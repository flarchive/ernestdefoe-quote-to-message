import app from 'flarum/forum/app';
import { extend } from 'flarum/common/extend';
import Button from 'flarum/common/components/Button';
import PostControls from 'flarum/forum/utils/PostControls';
import extractText from 'flarum/common/utils/extractText';
import type ItemList from 'flarum/common/utils/ItemList';
import type Post from 'flarum/common/models/Post';
import type Mithril from 'mithril';
import { messageFor, shorten, textOfPost } from './quote';

export { default as extend } from './extend';

app.initializers.add('ernestdefoe-quote-to-message', () => {
  // PostControls is a plain object, not a class: extended directly (a module path extends a prototype).
  extend(PostControls, 'userControls', function (items: ItemList<Mithril.Children>, ...args: unknown[]) {
    const post = args[0] as Post;
    if (!app.forum.attribute<boolean>('canQuoteToMessage') || post.contentType() !== 'comment' || post.isHidden()) return;

    items.add(
      'quoteToMessage',
      <Button icon="fas fa-quote-right" onclick={() => quoteInMessage(post)}>
        {app.translator.trans('ernestdefoe-quote-to-message.forum.post_controls.quote_in_message')}
      </Button>
    );
  });
});

/**
 * Opens flarum/messages' composer with the post quoted. The member picks the recipients there: the
 * composer decides how many (one on Flarum 2.0, several where flarum/messages allows it).
 *
 * Text the member selected inside this post is quoted as chosen; otherwise the whole post's
 * readable text (quote.ts), shortened.
 */
function quoteInMessage(post: Post) {
  const user = post.user();
  const name = user ? user.displayName() : extractText(app.translator.trans('core.lib.username.deleted_text'));
  const url = app.forum.attribute<string>('baseOrigin') + app.route.post(post);
  const attribution = extractText(app.translator.trans('ernestdefoe-quote-to-message.forum.quote.attribution', { name, url }));
  const content = messageFor(selectedIn(post) || shorten(textOfPost(post.contentHtml() || '')), attribution);

  // ComposerBody is a lazy core module, and the message composer a lazy module of flarum/messages.
  flarum.reg.asyncModuleImport('flarum/forum/components/ComposerBody').then(() =>
    app.composer
      .load(messageComposer, {
        user: app.session.user,
        recipients: [],
        originalContent: content,
      })
      .then(() => app.composer.show())
  );
}

/** The text the member selected, when the selection lies inside this post's body. */
function selectedIn(post: Post): string {
  const selection = window.getSelection();
  const text = selection?.toString().trim() || '';
  if (!text || !selection?.rangeCount) return '';

  const node = selection.getRangeAt(0).commonAncestorContainer;
  const element = node.nodeType === 1 ? (node as Element) : node.parentElement;
  const body = element?.closest('.Post-body');

  return body && body.closest(`[data-id="${post.id()}"]`) ? text : '';
}

/**
 * flarum/messages' composer class. 🚨 Not `module.default`: core's asyncModuleImport gives each class
 * it loads a static `default` pointing at itself, so once ComposerBody has one, MessageComposer
 * INHERITS it and `.default` is ComposerBody (no onsubmit: the composer throws on render).
 */
async function messageComposer() {
  const loaded = await flarum.reg.asyncModuleImport('ext:flarum/messages/forum/components/MessageComposer');

  return { default: typeof loaded === 'function' ? loaded : loaded.default };
}
