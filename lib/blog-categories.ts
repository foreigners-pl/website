import { getSupabaseAdmin } from '@/lib/supabase';

export async function getActiveBlogCategories() {
  const supabase = getSupabaseAdmin();
  const { data: categories, error: categoryError } = await supabase.from('blog_categories').select('*').order('sort_order');
  if (categoryError) return { categories: [], verified: false };
  const ids = new Set<string>();
  const pageSize = 500;
  for (let offset = 0; ; offset += pageSize) {
    const { data: posts, error } = await supabase.from('blog_posts')
      .select('category_id,categories:blog_post_categories(category_id)')
      .eq('status','published').order('id').range(offset, offset + pageSize - 1);
    if (error) return { categories: categories ?? [], verified: false };
    for (const post of posts ?? []) {
      if (post.category_id) ids.add(post.category_id);
      for (const joined of post.categories ?? []) if (joined.category_id) ids.add(joined.category_id);
    }
    if ((posts?.length ?? 0) < pageSize) break;
  }
  return { categories: (categories ?? []).filter((cat) => ids.has(cat.id)), verified: true };
}
