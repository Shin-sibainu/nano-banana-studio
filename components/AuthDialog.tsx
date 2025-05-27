// Authentication dialog is temporarily disabled
// Will be implemented when authentication functionality is ready

/*
'use client';

import { useState } from 'react';
import { Auth } from '@supabase/auth-ui-react';
import { ThemeSupa } from '@supabase/auth-ui-shared';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { supabase } from '@/lib/supabase';

export function AuthDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>アカウント作成 / ログイン</DialogTitle>
        </DialogHeader>
        <Auth
          supabaseClient={supabase}
          appearance={{
            theme: ThemeSupa,
            variables: {
              default: {
                colors: {
                  brand: 'hsl(var(--primary))',
                  brandAccent: 'hsl(var(--primary))',
                },
              },
            },
          }}
          providers={['google']}
          localization={{
            variables: {
              sign_in: {
                email_label: 'メールアドレス',
                password_label: 'パスワード',
                button_label: 'ログイン',
                loading_button_label: '読み込み中...',
                social_provider_text: '{{provider}}でログイン',
                link_text: 'アカウントをお持ちの方はこちら',
              },
              sign_up: {
                email_label: 'メールアドレス',
                password_label: 'パスワード',
                button_label: 'アカウント作成',
                loading_button_label: '読み込み中...',
                social_provider_text: '{{provider}}で登録',
                link_text: '新規登録はこちら',
              },
            },
          }}
        />
      </DialogContent>
    </Dialog>
  );
}
*/

// Temporary placeholder component
export function AuthDialog() {
  return null;
}