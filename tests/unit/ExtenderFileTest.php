<?php

declare(strict_types=1);

namespace ErnestDefoe\QuoteToMessage\Tests\unit;

use Flarum\Extend\ExtenderInterface;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;

/** extend.php loads on its own (no class constants read at load time) and returns only extenders. */
class ExtenderFileTest extends TestCase
{
    #[Test]
    public function extend_php_returns_extenders(): void
    {
        $extenders = require __DIR__.'/../../extend.php';

        $this->assertIsArray($extenders);
        $this->assertNotEmpty($extenders);
        foreach ($extenders as $extender) {
            $this->assertInstanceOf(ExtenderInterface::class, $extender);
        }
    }
}
