import { Hono } from "hono";
import { Env } from './core-utils';
export function userRoutes(app: Hono<{ Bindings: Env }>) {
    // Existing test route
    app.get('/api/test', (c) => c.json({ success: true, data: { name: 'this works' }}));
    // New Welcome API endpoint
    app.get('/api/welcome', (c) => {
        const hour = new Date().getHours();
        let greeting = "Good Morning";
        if (hour >= 12 && hour < 18) greeting = "Good Afternoon";
        if (hour >= 18) greeting = "Good Evening";
        // Return a dynamic greeting based on server time
        return c.json({ 
            success: true, 
            data: { 
                message: greeting,
                timestamp: new Date().toISOString(),
                server: "Cloudflare Workers"
            }
        });
    });
}