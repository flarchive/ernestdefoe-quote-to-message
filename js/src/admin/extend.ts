import app from 'flarum/admin/app';
import Extend from 'flarum/common/extenders';

/* The one permission. The action also needs flarum/messages' own permission to send messages. */
export default [
  new Extend.Admin().permission(
    () => ({
      permission: 'ernestdefoe-quote-to-message.use',
      icon: 'fas fa-quote-right',
      label: app.translator.trans('ernestdefoe-quote-to-message.admin.permissions.use'),
    }),
    'reply',
    50
  ),
];
