<?php

declare(strict_types=1);

namespace ErnestDefoe\QuoteToMessage\Tests\integration\api;

use Flarum\Group\Group;
use Flarum\Testing\integration\RetrievesAuthorizedUsers;
use Flarum\Testing\integration\TestCase;
use PHPUnit\Framework\Attributes\Test;

/**
 * Who gets "Quote in a message": members with our permission (Members by default) who may also send
 * messages under flarum/messages' own permission. Users: 1 admin, 2 member.
 */
class ForumFieldTest extends TestCase
{
    use RetrievesAuthorizedUsers;

    protected function setUp(): void
    {
        parent::setUp();

        $this->extension('flarum-messages', 'ernestdefoe-quote-to-message');
        $this->prepareDatabase(['users' => [$this->normalUser()]]);
    }

    private function can(?int $as): ?bool
    {
        $response = $this->send($this->request('GET', '/api', $as ? ['authenticatedAs' => $as] : []));
        $this->assertSame(200, $response->getStatusCode(), (string) $response->getBody());
        $json = json_decode((string) $response->getBody(), true);

        return is_array($json) ? ($json['data']['attributes']['canQuoteToMessage'] ?? null) : null;
    }

    #[Test]
    public function members_and_admins_get_the_action_and_guests_do_not(): void
    {
        $this->assertTrue($this->can(2));
        $this->assertTrue($this->can(1));
        $this->assertFalse($this->can(null));
    }

    #[Test]
    public function without_our_permission_a_member_does_not_get_it(): void
    {
        $this->database()->table('group_permission')
            ->where('permission', 'ernestdefoe-quote-to-message.use')
            ->where('group_id', Group::MEMBER_ID)
            ->delete();

        $this->assertFalse($this->can(2));
    }

    #[Test]
    public function a_member_who_may_not_send_messages_does_not_get_it(): void
    {
        $this->database()->table('group_permission')
            ->where('permission', 'dialog.sendMessage')
            ->where('group_id', Group::MEMBER_ID)
            ->delete();

        $this->assertFalse($this->can(2));
    }
}
