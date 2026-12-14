import { createRouter, createWebHistory } from 'vue-router';
import PortfolioPage from '@/pages/PortfolioPage.vue';
import BlogPage from '@/pages/BlogPage.vue';
import BlogPostPage from '@/pages/BlogPostPage.vue';
import NotFoundPage from '@/pages/NotFoundPage.vue';
import { scrollToTarget, scrollToTop } from '@/lib/smoothScroll';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: PortfolioPage },
    { path: '/blog', name: 'blog', component: BlogPage },
    { path: '/blog/:slug', name: 'blog-post', component: BlogPostPage },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundPage }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      // Jump straight to the section on first load or from another page, glide when on the same page.
      const immediate = !from.matched.length || to.path !== from.path;
      if (scrollToTarget(to.hash, { immediate })) return false;
      return { el: to.hash };
    }
    if (savedPosition) return savedPosition;
    scrollToTop();
    return { top: 0 };
  }
});

export default router;
