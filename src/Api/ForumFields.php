<?php

declare(strict_types=1);

namespace ErnestDefoe\QuoteToMessage\Api;

use Flarum\Api\Context;
use Flarum\Api\Schema;

/** What the forum payload carries for us. The actor's groups are already loaded: no query. */
class ForumFields
{
    /** @return list<Schema\Boolean> */
    public function __invoke(): array
    {
        return [
            // Our permission, and flarum/messages' own: someone who can't send messages couldn't
            // send the quote either, so they don't get the action.
            Schema\Boolean::make('canQuoteToMessage')
                ->get(fn (object $forum, Context $context): bool => $context->getActor()->hasPermission('ernestdefoe-quote-to-message.use')
                    && $context->getActor()->can('sendAnyMessage')),
        ];
    }
}
