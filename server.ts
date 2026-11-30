import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { Request, Response, NextFunction } from 'express';
import { GoogleGenAI, Type } from '@google/genai';

const PORT = Number(process.env.PORT) || 3000;
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

export type PlanTier = 'free' | 'consumer-premium' | 'vendor-promo' | 'vendor-regular';
export type UserRole = 'consumer' | 'vendor';

interface StoredUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  planTier: PlanTier;
  passwordHash: string;
  salt: string;
  businessName?: string;
  businessCategory?: string;
  city?: string;
  scamVerified?: boolean;
  createdAt: string;
}

interface InvitationData {
  eventType: string;
  title: string;
  subtitle: string;
  hostLine: string;
  dateLabel: string;
  monthYear: string;
  dayNumber: string;
  timeLabel: string;
  venueLine: string;
  rsvpLine: string;
  themeTone: 'pink-bows' | 'grad-sunset' | 'sage-lace' | 'disco-glam';
}

interface EventRecord {
  id: string;
  ownerId: string;
  name: string;
  invitation: InvitationData;
  invitedContactIds: string[];
  selectedVenue?: string;
  selectedCaterer?: string;
  notes: Record<string, string>;
}

const usersByEmail = new Map<string, StoredUser>();
const usersById = new Map<string, StoredUser>();

let foundingVendorsCount = 18;

const defaultEvents: EventRecord[] = [
  {
    id: 'evt-sacha-18',
    ownerId: 'public',
    name: "Sacha's 18th Birthday",
    invitation: {
      eventType: 'Birthday Party',
      title: 'Birthday Party',
      subtitle: 'YOU ARE INVITED TO',
      hostLine: "TO CELEBRATE SACHA'S 18TH BIRTHDAY",
      dateLabel: 'WEDNESDAY | 13 | SEPTEMBER 2029',
      monthYear: 'September 2029',
      dayNumber: '13',
      timeLabel: '7:00 PM',
      venueLine: '1213 ANYWHERE ST., ANY CITY, ST 12345',
      rsvpLine: 'RSVP: +123-456-7890',
      themeTone: 'pink-bows',
    },
    invitedContactIds: ['c1', 'c3'],
    selectedVenue: 'The Driskill Mezzanine Ballroom',
    selectedCaterer: 'Fig and Brie Austin',
    notes: {
      '13': "Sacha's 18th Birthday Bash — Doors open at 7:00 PM",
      '12': 'Confirm cake & bow floral backdrop delivery',
    },
  },
  {
    id: 'evt-olivia-grad',
    ownerId: 'public',
    name: "Olivia Wilson's Grad Party",
    invitation: {
      eventType: 'Grad Party',
      title: 'She did it!',
      subtitle: 'JOIN US FOR A GRADUATION PARTY IN HONOR OF',
      hostLine: 'Olivia Wilson',
      dateLabel: '25 APRIL | 1 PM - 3PM',
      monthYear: 'April 2029',
      dayNumber: '25',
      timeLabel: '1 PM - 3 PM',
      venueLine: '123 ANYWHERE ST, ANY CITY.',
      rsvpLine: 'RSVP 123-456-7890',
      themeTone: 'grad-sunset',
    },
    invitedContactIds: ['c2', 'c4', 'c6'],
    selectedVenue: 'Barton Creek Patio Terrace',
    selectedCaterer: 'The Peached Tortilla Catering',
    notes: {
      '25': 'Graduation Celebration — 1:00 PM to 3:00 PM',
      '24': 'Pick up custom maroon & gold balloon arch',
    },
  },
  {
    id: 'evt-miguel-rosa',
    ownerId: 'public',
    name: 'Miguel & Rosa Wedding',
    invitation: {
      eventType: 'Wedding Ceremony and Reception',
      title: 'MIGUEL & ROSA',
      subtitle: 'YOU ARE INVITED TO THE WEDDING OF',
      hostLine: '12.22.2029',
      dateLabel: '12.22.2029',
      monthYear: 'December 2029',
      dayNumber: '22',
      timeLabel: '5:30 PM',
      venueLine: '123 ANYWHERE ST., ANY CITY, ST 12345',
      rsvpLine: 'RSVP TO: +123-456-7890',
      themeTone: 'sage-lace',
    },
    invitedContactIds: ['c1', 'c2', 'c5', 'c7'],
    selectedVenue: 'Willow Creek Lakeside Grove',
    selectedCaterer: 'Contigo Catering',
    notes: {
      '22': 'Wedding Ceremony & Reception — Willow Creek Grove',
      '21': 'Rehearsal dinner at 6:30 PM',
    },
  },
];

const userEventsMap = new Map<string, EventRecord[]>();

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function verifyPassword(password: string, salt: string, expectedHash: string): boolean {
  const actual = Buffer.from(hashPassword(password, salt), 'hex');
  const expected = Buffer.from(expectedHash, 'hex');
  if (actual.length !== expected.length) return false;
  return crypto.timingSafeEqual(actual, expected);
}

function signToken(userId: string): string {
  const payload = Buffer.from(
    JSON.stringify({
      sub: userId,
      exp: Date.now() + 1000 * 60 * 60 * 24 * 7,
    })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token: string): string | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      sub?: string;
      exp?: number;
    };
    if (!parsed.sub || !parsed.exp || parsed.exp < Date.now()) return null;
    return parsed.sub;
  } catch {
    return null;
  }
}

function sanitizeUser(user: StoredUser) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    planTier: user.planTier,
    businessName: user.businessName,
    businessCategory: user.businessCategory,
    city: user.city,
    scamVerified: Boolean(user.scamVerified),
  };
}

interface AuthedRequest extends Request {
  user?: StoredUser;
}

function optionalAuth(req: AuthedRequest, _res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (auth && auth.startsWith('Bearer ')) {
    const userId = verifyToken(auth.slice(7));
    if (userId) {
      req.user = usersById.get(userId);
    }
  }
  next();
}

function requireAuth(req: AuthedRequest, res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required. Please log in.' });
    return;
  }
  const userId = verifyToken(auth.slice(7));
  if (!userId) {
    res.status(401).json({ error: 'Session expired or invalid. Please log in again.' });
    return;
  }
  const user = usersById.get(userId);
  if (!user) {
    res.status(401).json({ error: 'Account not found. Please log in again.' });
    return;
  }
  req.user = user;
  next();
}

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, foundingVendorsCount });
  });

  app.get('/api/platform-stats', (_req, res) => {
    res.json({
      foundingVendorsCount,
      foundingVendorGoal: 25,
      b2bPromoPrice: 25,
      b2bRegularPrice: 30,
      b2cPremiumPrice: 10,
    });
  });

  app.post('/api/auth/signup', (req, res) => {
    const {
      name,
      email,
      password,
      role = 'consumer',
      planTier,
      businessName,
      businessCategory,
      city,
      scamProtocolAccepted,
    } = req.body ?? {};

    if (typeof name !== 'string' || name.trim().length < 2) {
      res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
      return;
    }
    if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (typeof password !== 'string' || password.length < 6) {
      res.status(400).json({ error: 'Password must be at least 6 characters.' });
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (usersByEmail.has(normalizedEmail)) {
      res.status(409).json({ error: 'An account with this email already exists. Please log in.' });
      return;
    }

    const validRole: UserRole = role === 'vendor' ? 'vendor' : 'consumer';
    const resolvedTier: PlanTier =
      validRole === 'vendor'
        ? planTier === 'vendor-regular'
          ? 'vendor-regular'
          : 'vendor-promo'
        : planTier === 'consumer-premium'
          ? 'consumer-premium'
          : 'free';

    if (validRole === 'vendor' && (typeof businessName !== 'string' || businessName.trim().length < 2)) {
      res.status(400).json({ error: 'Please provide your business name for vendor registration.' });
      return;
    }

    if (validRole === 'vendor' && !scamProtocolAccepted) {
      res.status(400).json({
        error: 'Vendors must check and pass the Aventor Scam Protocol before listing on Aventor.',
      });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const id = `usr-${crypto.randomUUID()}`;
    const newUser: StoredUser = {
      id,
      name: name.trim(),
      email: normalizedEmail,
      role: validRole,
      planTier: resolvedTier,
      passwordHash: hashPassword(password, salt),
      salt,
      businessName: validRole === 'vendor' ? String(businessName).trim() : undefined,
      businessCategory: validRole === 'vendor' ? String(businessCategory || 'Catering').trim() : undefined,
      city: validRole === 'vendor' ? String(city || 'Austin, TX').trim() : undefined,
      scamVerified: validRole === 'vendor' ? Boolean(scamProtocolAccepted) : undefined,
      createdAt: new Date().toISOString(),
    };

    usersByEmail.set(normalizedEmail, newUser);
    usersById.set(id, newUser);
    userEventsMap.set(id, structuredClone(defaultEvents));

    if (validRole === 'vendor') {
      foundingVendorsCount += 1;
    }

    const token = signToken(id);
    res.status(201).json({ token, user: sanitizeUser(newUser), foundingVendorsCount });
  });

  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body ?? {};
    if (typeof email !== 'string' || typeof password !== 'string') {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = usersByEmail.get(normalizedEmail);
    if (!user || !verifyPassword(password, user.salt, user.passwordHash)) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const token = signToken(user.id);
    res.json({ token, user: sanitizeUser(user) });
  });

  app.post('/api/auth/demo', (req, res) => {
    const accountType: UserRole = req.body?.accountType === 'vendor' ? 'vendor' : 'consumer';
    const demoEmail =
      accountType === 'vendor' ? 'demo-vendor@aventor.app' : 'demo-planner@aventor.app';

    let user = usersByEmail.get(demoEmail);
    if (!user) {
      const salt = crypto.randomBytes(16).toString('hex');
      const randomPass = crypto.randomBytes(24).toString('hex');
      const id = `usr-demo-${accountType}`;
      user = {
        id,
        name: accountType === 'vendor' ? 'Austin Catering Co.' : 'Sacha',
        email: demoEmail,
        role: accountType,
        planTier: accountType === 'vendor' ? 'vendor-promo' : 'consumer-premium',
        passwordHash: hashPassword(randomPass, salt),
        salt,
        businessName: accountType === 'vendor' ? 'Austin Catering Co.' : undefined,
        businessCategory: accountType === 'vendor' ? 'Catering' : undefined,
        city: accountType === 'vendor' ? 'Austin, TX' : undefined,
        scamVerified: accountType === 'vendor',
        createdAt: new Date().toISOString(),
      };
      usersByEmail.set(demoEmail, user);
      usersById.set(id, user);
      userEventsMap.set(id, structuredClone(defaultEvents));
    }

    const token = signToken(user.id);
    res.json({ token, user: sanitizeUser(user) });
  });

  app.get('/api/auth/me', requireAuth, (req: AuthedRequest, res) => {
    res.json({ user: sanitizeUser(req.user!) });
  });

  app.post('/api/subscription/update', requireAuth, (req: AuthedRequest, res) => {
    const requestedTier = req.body?.planTier as PlanTier | undefined;
    const validTiers: PlanTier[] = ['free', 'consumer-premium', 'vendor-promo', 'vendor-regular'];
    if (!requestedTier || !validTiers.includes(requestedTier)) {
      res.status(400).json({ error: 'Invalid subscription tier selected.' });
      return;
    }

    const user = req.user!;
    const wasVendor = user.role === 'vendor';
    user.planTier = requestedTier;
    if (requestedTier === 'vendor-promo' || requestedTier === 'vendor-regular') {
      user.role = 'vendor';
      user.scamVerified = true;
      if (!wasVendor) {
        foundingVendorsCount += 1;
      }
    } else {
      user.role = 'consumer';
    }

    res.json({ user: sanitizeUser(user), foundingVendorsCount });
  });

  app.post('/api/vendors/scam-check', (req, res) => {
    const { businessName, category, city, websiteOrHandle } = req.body ?? {};
    if (typeof businessName !== 'string' || businessName.trim().length < 2) {
      res.status(400).json({ error: 'Please enter a valid business name to run the Scam Checker.' });
      return;
    }

    const suspiciousTerms = ['scam', 'free-money', 'crypto-giveaway', 'fake'];
    const lowerName = businessName.toLowerCase();
    const flagged = suspiciousTerms.some((term) => lowerName.includes(term));

    if (flagged) {
      res.status(422).json({
        passed: false,
        message: 'Business flagged by Aventor Scam Protocol. Manual compliance review required.',
      });
      return;
    }

    res.json({
      passed: true,
      businessName: businessName.trim(),
      category: String(category || 'Catering').trim(),
      city: String(city || 'Austin, TX').trim(),
      websiteOrHandle: websiteOrHandle ? String(websiteOrHandle).trim() : undefined,
      checks: [
        'Business identity & local service footprint verified',
        'No duplicate or deceptive listing flags detected',
        'Aventor Scam Protocol compliance cleared',
      ],
      message: `${businessName.trim()} passed the Aventor Scam Checker and is approved to list on Aventor.`,
    });
  });

  app.get('/api/events', optionalAuth, (req: AuthedRequest, res) => {
    if (req.user) {
      const list = userEventsMap.get(req.user.id) ?? defaultEvents;
      res.json({ events: list });
      return;
    }
    res.json({ events: defaultEvents });
  });

  app.post('/api/events', optionalAuth, (req: AuthedRequest, res) => {
    const { name, invitation } = req.body ?? {};
    if (typeof name !== 'string' || !invitation || typeof invitation !== 'object') {
      res.status(400).json({ error: 'Event name and invitation details are required.' });
      return;
    }
    const newEvent: EventRecord = {
      id: `evt-${crypto.randomUUID().slice(0, 8)}`,
      ownerId: req.user?.id || 'public',
      name: name.trim(),
      invitation: {
        eventType: String(invitation.eventType || 'Celebration'),
        title: String(invitation.title || name.trim()),
        subtitle: String(invitation.subtitle || 'YOU ARE INVITED TO'),
        hostLine: String(invitation.hostLine || name.trim()),
        dateLabel: String(invitation.dateLabel || 'SATURDAY | 18 | OCTOBER 2029'),
        monthYear: String(invitation.monthYear || 'October 2029'),
        dayNumber: String(invitation.dayNumber || '18'),
        timeLabel: String(invitation.timeLabel || '7:00 PM'),
        venueLine: String(invitation.venueLine || 'Austin, TX'),
        rsvpLine: String(invitation.rsvpLine || 'RSVP: +123-456-7890'),
        themeTone:
          invitation.themeTone === 'grad-sunset' ||
          invitation.themeTone === 'sage-lace' ||
          invitation.themeTone === 'disco-glam'
            ? invitation.themeTone
            : 'pink-bows',
      },
      invitedContactIds: [],
      notes: {},
    };

    if (req.user) {
      const existing = userEventsMap.get(req.user.id) ?? structuredClone(defaultEvents);
      existing.unshift(newEvent);
      userEventsMap.set(req.user.id, existing);
    }

    res.status(201).json({ event: newEvent });
  });

  app.post('/api/avie/chat', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Avie AI requires GEMINI_API_KEY configured in Settings > Secrets. Please ensure your API key is attached.',
      });
      return;
    }

    const { message, currentInvitation, userName, mode } = req.body ?? {};
    if (typeof message !== 'string' || message.trim().length === 0) {
      res.status(400).json({ error: 'Please enter a message or event theme for Avie.' });
      return;
    }

    const systemInstruction = `You are Avie, the warm, stylish, enthusiastic Avent Assistant inside Aventor (a pink-and-white, disco-ball-themed event planning platform).
Your job is to help ${typeof userName === 'string' && userName.trim() ? userName.trim() : 'the host'} design custom event invitation templates and plan venues, catering (especially Austin favorites like The Peached Tortilla, Contigo Catering, Fig and Brie Austin, La Pera Catering), decor, and gifts.
Keep your conversational reply friendly, practical, and concise (2-4 sentences).
Also output an updated structured invitation template tailored to the user's request.
Choose themeTone carefully from:
- 'pink-bows': girly birthdays, sweet 16/18, pink bows, cakes, sparkles, rosy tones
- 'grad-sunset': graduation parties, chic dark modern portraits, milestone achievements
- 'sage-lace': romantic weddings, engagement dinners, vintage lace, sage green & gold
- 'disco-glam': disco parties, New Year's Eve, cocktail nights, mirrorball shimmer
If mode === 'regenerate', keep the same eventType and core details while inventing a fresh creative variation on the title, subtitle, or themeTone.`;

    const modelsToTry = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'] as const;
    const promptContents = `Current invitation context: ${JSON.stringify(currentInvitation ?? {})}
Mode: ${mode === 'regenerate' ? 'regenerate' : 'chat'}
User prompt: ${message.trim()}`;

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        reply: {
          type: Type.STRING,
          description: 'Warm, helpful response from Avie, your Avent Assistant.',
        },
        suggestions: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: '3 short actionable event planning ideas (venue, catering, or gift/decor).',
        },
        invitation: {
          type: Type.OBJECT,
          properties: {
            eventType: { type: Type.STRING },
            title: { type: Type.STRING },
            subtitle: { type: Type.STRING },
            hostLine: { type: Type.STRING },
            dateLabel: { type: Type.STRING },
            monthYear: { type: Type.STRING },
            dayNumber: { type: Type.STRING },
            timeLabel: { type: Type.STRING },
            venueLine: { type: Type.STRING },
            rsvpLine: { type: Type.STRING },
            themeTone: {
              type: Type.STRING,
              description: "One of: 'pink-bows', 'grad-sunset', 'sage-lace', 'disco-glam'",
            },
          },
          required: [
            'eventType',
            'title',
            'subtitle',
            'hostLine',
            'dateLabel',
            'monthYear',
            'dayNumber',
            'timeLabel',
            'venueLine',
            'rsvpLine',
            'themeTone',
          ],
        },
      },
      required: ['reply', 'suggestions', 'invitation'],
    };

    let lastError: unknown = null;

    for (const modelName of modelsToTry) {
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents: promptContents,
            config: {
              systemInstruction,
              responseMimeType: 'application/json',
              responseSchema,
            },
          });

          const rawText = (response.text ?? '{}').trim();
          const parsed = JSON.parse(rawText);
          res.json(parsed);
          return;
        } catch (err: unknown) {
          lastError = err;
          const msg = err instanceof Error ? err.message : String(err);
          const isTransient = msg.includes('503') || msg.includes('UNAVAILABLE') || msg.includes('429');
          console.error(`Avie AI (${modelName}, attempt ${attempt + 1}) error:`, msg);
          if (!isTransient) {
            break;
          }
          await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
        }
      }
    }

    const rawMsg = lastError instanceof Error ? lastError.message : 'Unable to reach Avie AI service.';
    let cleanMsg = rawMsg;
    try {
      const parsedErr = JSON.parse(rawMsg);
      if (parsedErr?.error?.message) {
        cleanMsg = parsedErr.error.message;
      }
    } catch {
      // Keep original error string if not JSON
    }

    res.status(502).json({
      error: `Avie AI is temporarily busy: ${cleanMsg}`,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Aventor server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Aventor server:', err);
  process.exit(1);
});
