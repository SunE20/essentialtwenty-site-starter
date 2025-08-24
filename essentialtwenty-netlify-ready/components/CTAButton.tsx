import Link from 'next/link'

export default function CTAButton({ className = '' }: { className?: string }) {
  const dm = "https://l.facebook.com/l.php?u=https%3A%2F%2Fm.me%2Fessentialtwenty%3Ffbclid%3DIwZXh0bgNhZW0CMTAAYnJpZBExZE1xcWNFakxLNnhWM2RkMAEevHJXNdiP7f714cZ8vAi1JFD537CrA4lr_dx0xPydAd0CM2b3Zrh7nK_Y94s_aem_wKshbzxeZsKUyn0JpVrTCQ&h=AT2h7njtL53VUewQ9mHnx4fj5PaJTVwNWrHQFpKRyT1qqNHe5VJXnJf-Hkbs4swcR3p-logc24qQGvhtiToCZoDH46nYzH9fwq-CDjWBTWOsMXd9nLzypSWwrWwrWSB9lRfAzC8lmS-5CeMrTnU&__tn__=-UK-R&c[0]=AT0i844_fQuoYFx1TQsGT6wCsm0s_P63_NEOwt7Pvu-QVqY_L1IhMNEsS1exlP476bHfkWVuwZ3U4jSaqZMa14ivZ19BuSQsJ2Chi5kyec28rmdSguddpSViBii4iTmW4AowDVE_xAWwk0E2G0Mfm29S6uAqGNg5d9zfTxv7y9ydyQUlsOHyXkwH3StUnr0OAwR3Z_wNH1miuLno3IlGMyBW"
  return (
    <Link href={dm} className={`inline-flex items-center rounded-2xl bg-brand px-5 py-3 text-white hover:bg-brand-dark transition ${className}`}>
      คุยกับเราใน Messenger
    </Link>
  )
}
