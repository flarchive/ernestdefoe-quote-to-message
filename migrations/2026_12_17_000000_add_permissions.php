<?php

declare(strict_types=1);

use Flarum\Database\Migration;
use Flarum\Group\Group;

// Members may quote posts in a message by default; the admin changes it on the Permissions page.
return Migration::addPermissions([
    'ernestdefoe-quote-to-message.use' => Group::MEMBER_ID,
]);
