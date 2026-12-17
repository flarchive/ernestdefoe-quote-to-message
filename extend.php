<?php

declare(strict_types=1);

/*
 * Quote to Message for Flarum 2.
 *
 * A "Quote in a message" action on posts opens flarum/messages' own composer with the post quoted,
 * so the member picks who it goes to there: one person on Flarum 2.0, several where flarum/messages
 * allows it. Nothing is sent or stored by this extension; flarum/messages checks and saves the
 * message as it does any other. The action shows to members with this extension's permission who
 * may also send messages (Api\ForumFields).
 *
 * String literals only below, never one of our class constants read at load time: it would
 * autoload during boot and fatal every request while a deploy swaps composer's autoload map.
 */

use ErnestDefoe\QuoteToMessage\Api\ForumFields;
use Flarum\Api\Resource\ForumResource;
use Flarum\Extend;

return [
    (new Extend\Frontend('forum'))
        ->js(__DIR__.'/js/dist/forum.js'),

    (new Extend\Frontend('admin'))
        ->js(__DIR__.'/js/dist/admin.js'),

    new Extend\Locales(__DIR__.'/locale'),

    (new Extend\ApiResource(ForumResource::class))
        ->fields(ForumFields::class),
];
