import Head from 'next/head'
import styles from '@/styles/Home.module.css'
import Button from '@/components/Button'

export default function Home() {
  return (
    <>
      <Head>
        <title>Embed Genie</title>
        <meta name="description" content="Get answers from your documents" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className={styles.main}>

        <div className={styles.center}>
          <h1 className={styles.h1}>Embed Genie</h1>
          
        </div>
      <div className={styles.center}>
      <Button label="Upload any document"/>
        </div>
      
      </main>
    </>
  )
}
