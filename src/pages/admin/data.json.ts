/** /admin/data.json: solange admin.dashboard = false nur { "disabled": true } (Standard 13.2) */
import type { APIRoute } from 'astro';
import { adminDashboard } from '@/lib/env';

export const GET: APIRoute = () => new Response(JSON.stringify(adminDashboard ? {} : { disabled: true }), { headers: { 'content-type': 'application/json' } });
