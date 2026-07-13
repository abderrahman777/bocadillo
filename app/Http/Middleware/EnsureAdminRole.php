<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureAdminRole
{
    /**
     * Restrict to full admins (staff can manage menu/orders but not
     * settings, discounts, agences, delivery zones or staff accounts).
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if (! $user || ! $user->isAdmin()) {
            abort(403, 'Réservé aux administrateurs.');
        }

        return $next($request);
    }
}
