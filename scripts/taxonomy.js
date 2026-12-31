'use strict';

// 标签 / 分类总览页使用的标签插件，输出与归档页一致的胶囊样式
function renderList(items, itemClass, linkClass) {
  const root = hexo.config.root || '/';
  let html = '';
  items.forEach(function (item) {
    const href = encodeURI(root + item.path);
    html +=
      '<div class="' + itemClass + '">' +
      '<a class="' + linkClass + '" href="' + href + '">' + item.name + '</a>' +
      '</div>';
  });
  return html;
}

hexo.extend.tag.register('allTags', function () {
  const tags = hexo.locals.get('tags').sort('name');
  return (
    '<div class="tag-wrap">' +
    renderList(tags, 'archives-tag-list-item', 'archives-tag-list-link') +
    '</div>'
  );
});

hexo.extend.tag.register('allCategories', function () {
  const categories = hexo.locals.get('categories').sort('name');
  return (
    '<div class="category-wrap">' +
    renderList(categories, 'archives-category-list-item', 'archives-category-list-link') +
    '</div>'
  );
});
