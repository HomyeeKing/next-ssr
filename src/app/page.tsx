'use client';

import { Suspense, use, useEffect, cache } from 'react';
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
async function test1(tm: number) {
  await sleep(tm);
  return 123;
}

function AsyncComp1() {
  use(sleep(2000));
  const posts = [{ id: 1, title: 'Hello World' }];

  return (
    <ul>
      {posts.map((post: any) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
function AsyncComp2() {
  use(sleep(3000));
  const posts = [{ id: 1, title: 'Hello World' }];
  useEffect(() => {
    console.log('effect2');
  }, []);
  return (
    <ul>
      {posts.map((post: any) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
function AsyncComp3() {
  use(test1(3000));
  useEffect(() => {
    console.log('effect3');
  }, []);
  return <div onClick={() => console.log('comp3')}>comp3</div>;
}

export default function Home() {
  useEffect(() => {
    console.log('hello world');
  }, []);
  return (
    <>
      <Suspense fallback={'loading1...'}>
        <AsyncComp1 />
      </Suspense>
      <br />
      <Suspense fallback={'loading2...'}>
        <AsyncComp2 />
      </Suspense>
      <br />
      <Suspense fallback={'loading3...'}>
        <AsyncComp3 />
      </Suspense>
    </>
  );
}
