import { FaReact, FaJs, FaPython, FaHtml5, FaCss3, FaBootstrap, FaGithub } from 'react-icons/fa';
import {
  SiTailwindcss, SiPostman, SiSass, SiRedux, SiNextdotjs, SiTypescript, SiTurborepo, SiVite,
  SiNodedotjs, SiAnthropic, SiShadcnui, SiVitest, SiPlaywright, SiMockserviceworker,
  SiGithubactions, SiSentry, SiSupabase, SiUpstash, SiOpenapiinitiative, SiVercel,
} from 'react-icons/si';
import {
  TbBrandFramerMotion, TbStack2, TbBrain, TbPrompt, TbTopologyStar3, TbTextDirectionRtl,
} from 'react-icons/tb';

// Display order and labels of the toolkit groups on the About page.
export const skillGroups = [
  { key: 'core',     label: 'Core' },
  { key: 'ai',       label: 'AI & agents' },
  { key: 'styling',  label: 'Interface' },
  { key: 'quality',  label: 'Testing & quality' },
  { key: 'platform', label: 'Data & platform' },
  { key: 'tooling',  label: 'Tooling' },
];

// `category` is a key from skillGroups. Skills with no brand mark use a neutral Tabler icon.
export const skills = [
  { icon: FaReact,             label: 'React',                 category: 'core' },
  { icon: SiNextdotjs,         label: 'Next.js',               category: 'core' },
  { icon: SiTypescript,        label: 'TypeScript',            category: 'core' },
  { icon: FaJs,                label: 'JavaScript',            category: 'core' },
  { icon: SiNodedotjs,         label: 'Node.js',               category: 'core' },
  { icon: SiRedux,             label: 'Redux',                 category: 'core' },
  { icon: TbStack2,            label: 'Zustand',               category: 'core' },
  { icon: SiTurborepo,         label: 'Turborepo',             category: 'core' },

  { icon: TbBrain,             label: 'LLM integration',       category: 'ai' },
  { icon: TbPrompt,            label: 'Prompt design',         category: 'ai' },
  { icon: SiAnthropic,         label: 'Claude Code agents',    category: 'ai' },
  { icon: TbTopologyStar3,     label: 'Multi-agent workflows', category: 'ai' },

  { icon: SiTailwindcss,       label: 'Tailwind CSS',          category: 'styling' },
  { icon: SiShadcnui,          label: 'shadcn/ui',             category: 'styling' },
  { icon: TbBrandFramerMotion, label: 'Framer Motion',         category: 'styling' },
  { icon: TbTextDirectionRtl,  label: 'Arabic / RTL',          category: 'styling' },
  { icon: SiSass,              label: 'Sass',                  category: 'styling' },
  { icon: FaBootstrap,         label: 'Bootstrap',             category: 'styling' },
  { icon: FaHtml5,             label: 'HTML5',                 category: 'styling' },
  { icon: FaCss3,              label: 'CSS3',                  category: 'styling' },

  { icon: SiVitest,            label: 'Vitest',                category: 'quality' },
  { icon: SiPlaywright,        label: 'Playwright',            category: 'quality' },
  { icon: SiMockserviceworker, label: 'MSW',                   category: 'quality' },
  { icon: SiGithubactions,     label: 'GitHub Actions',        category: 'quality' },
  { icon: SiSentry,            label: 'Sentry',                category: 'quality' },

  { icon: SiSupabase,          label: 'Supabase',              category: 'platform' },
  { icon: SiUpstash,           label: 'Upstash Redis',         category: 'platform' },
  { icon: SiOpenapiinitiative, label: 'OpenAPI',               category: 'platform' },
  { icon: SiVercel,            label: 'Vercel',                category: 'platform' },

  { icon: SiVite,              label: 'Vite',                  category: 'tooling' },
  { icon: FaPython,            label: 'Python',                category: 'tooling' },
  { icon: SiPostman,           label: 'Postman',               category: 'tooling' },
  { icon: FaGithub,            label: 'GitHub',                category: 'tooling' },
];
