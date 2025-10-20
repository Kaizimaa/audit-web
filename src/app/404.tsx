'use client';

import { useRouter } from 'next/router';
import Button from 'antd/lib/button';
import Result from 'antd/lib/result';

export default function Custom404() {
  const router = useRouter();

  function renderButton() {
    return (
      <Button
        type="primary"
        onClick={() => {
          router.replace('/home');
        }}
      >
        Back Home
      </Button>
    );
  }

  return (
    <Result status="404" title="404" subTitle="Maap, Halaman Tidak Ditemukan." extra={renderButton()} />
  );
}
