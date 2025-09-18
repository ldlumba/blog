import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';

export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hello everyone! I'm Liandrei Lumba, and I enjoy reading manga. I'm always open to figuring out new stuff.</p>
        <p>I have a passion for all things anime and music. In my free time, I love playing online games.</p>
        <p>My favorite music genres are relaxing international songs, which I love for their different and unique melodies. As for food, I'm a big fan of fried chicken, baby back ribs and ice cream.</p>
        <p>Looking ahead, my goal is to become a successful web designer and get into some coding jobs. I don't mind if it's full-stack, or just front end, I have fun in learning and being able to use my skills.</p>
        <p>(This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}