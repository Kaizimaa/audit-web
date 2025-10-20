'use client';

import { useRouter } from 'next/router';
import Button from 'antd/lib/button';
import Result from 'antd/lib/result';

export default function Custom500() {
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

  return <Result status="500" title="500" subTitle="Maap, Ada Kesalahan." extra={renderButton()} />;
}
