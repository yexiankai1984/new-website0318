// Supabase 客户端配置
// 使用说明：
// 1. 访问 https://supabase.com 注册账号
// 2. 创建新项目
// 3. 在 Database > Tables 中创建名为 "messages" 的表，字段如下：
//    - id: uuid (primary key, default: gen_random_uuid())
//    - name: text (not null)
//    - email: text (nullable)
//    - phone: text (nullable)
//    - message: text (not null)
//    - created_at: timestamp with time zone (default: now())
//    - is_admin: boolean (default: false) - 用于标记管理员回复
// 4. 在 Settings > API 中获取 Project URL 和 Anon Key
// 5. 将下面的占位符替换为您的真实配置

import { createClient } from '@supabase/supabase-js';

// 请替换为您的 Supabase 项目配置
const SUPABASE_URL = 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-key';

// 检查是否已配置
const isConfigured = !SUPABASE_URL.includes('your-project') && !SUPABASE_ANON_KEY.includes('your-anon-key');

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export { isConfigured };

// 留言数据类型
export interface Message {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  message: string;
  created_at: string;
  is_admin?: boolean;
}

// 留言板操作
export const messageApi = {
  // 获取所有留言
  async getMessages(): Promise<Message[]> {
    if (!isConfigured) {
      // 如果未配置 Supabase，从 localStorage 读取
      const stored = localStorage.getItem('guestbook_messages');
      return stored ? JSON.parse(stored) : [];
    }
    
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('获取留言失败:', error);
      return [];
    }
    
    return data || [];
  },

  // 添加留言
  async addMessage(message: Omit<Message, 'id' | 'created_at'>): Promise<Message | null> {
    if (!isConfigured) {
      // 如果未配置 Supabase，保存到 localStorage
      const stored = localStorage.getItem('guestbook_messages');
      const messages: Message[] = stored ? JSON.parse(stored) : [];
      const newMessage: Message = {
        ...message,
        id: Date.now().toString(),
        created_at: new Date().toISOString(),
      };
      messages.unshift(newMessage);
      localStorage.setItem('guestbook_messages', JSON.stringify(messages));
      return newMessage;
    }
    
    const { data, error } = await supabase
      .from('messages')
      .insert([message])
      .select()
      .single();
    
    if (error) {
      console.error('添加留言失败:', error);
      return null;
    }
    
    return data;
  },

  // 删除留言（需要管理员权限）
  async deleteMessage(id: string, adminKey: string): Promise<boolean> {
    // 管理员密钥验证（简单实现，生产环境应使用更安全的认证方式）
    if (adminKey !== 'admin123') {
      console.error('管理员密钥错误');
      return false;
    }

    if (!isConfigured) {
      // 如果未配置 Supabase，从 localStorage 删除
      const stored = localStorage.getItem('guestbook_messages');
      if (stored) {
        const messages: Message[] = JSON.parse(stored);
        const filtered = messages.filter(m => m.id !== id);
        localStorage.setItem('guestbook_messages', JSON.stringify(filtered));
      }
      return true;
    }
    
    const { error } = await supabase
      .from('messages')
      .delete()
      .eq('id', id);
    
    if (error) {
      console.error('删除留言失败:', error);
      return false;
    }
    
    return true;
  },
};
