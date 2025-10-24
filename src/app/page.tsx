// src/app/page.tsx
import { redirect } from 'next/navigation';

export default function IndexPage() {
  // redirect to home page
  redirect('/home');
}
