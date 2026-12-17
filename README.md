# Quote to Message

![License](https://img.shields.io/badge/license-MIT-blue.svg) [![Latest Stable Version](https://img.shields.io/packagist/v/ernestdefoe/quote-to-message.svg)](https://packagist.org/packages/ernestdefoe/quote-to-message)

A [Flarum 2](https://flarum.org) extension: quote a forum post in a private message, the way phpBB's "quote in a PM" works. It adds to [flarum/messages](https://github.com/flarum/messages) and needs it enabled.

## What it does

- **Quote in a message**, in every post's menu (the ⋯ button). It opens the message composer with the post quoted and a link back to it. You pick who it goes to in the composer, as with any message: one person on Flarum 2.0, several where flarum/messages allows it.
- **Quote just a part.** Select some text in the post first, and only that is quoted.
- **Only what everyone can see is quoted.** A whole-post quote keeps the post's text, lists and links, and leaves out other quotes, spoilers, pictures and blocks other extensions hide (such as "reply to see"). Long posts are cut at 2,000 characters.
- **Nothing new to store.** The message is sent and saved by flarum/messages like any other, with its usual checks and notifications.

![Quote in a message, in a post's menu](https://raw.githubusercontent.com/ernestdefoe/quote-to-message/1.0.0/screenshots/menu.png)

![The composer with the post quoted](https://raw.githubusercontent.com/ernestdefoe/quote-to-message/1.0.0/screenshots/composer.png)

![On a phone](https://raw.githubusercontent.com/ernestdefoe/quote-to-message/1.0.0/screenshots/phone-menu.png) ![The quote received](https://raw.githubusercontent.com/ernestdefoe/quote-to-message/1.0.0/screenshots/phone-sent.png)

## Install

```sh
composer require ernestdefoe/quote-to-message
```

Then enable it in your admin panel under Extensions (flarum/messages must be enabled first).

## Update

```sh
composer update ernestdefoe/quote-to-message
php flarum migrate
php flarum cache:clear
```

## Permissions

- **Quote posts in a private message** (in the Reply section of the Permissions page): Members by default. The action also needs flarum/messages' own permission to send messages; guests never see it.

## Links

- [Support](https://ernestdefoe.online)
- [Packagist](https://packagist.org/packages/ernestdefoe/quote-to-message)
- [Buy me a coffee](https://buymeacoffee.com/ernestdefoe)
