import { watchFile, unwatchFile } from 'fs'
import chalk from 'chalk'
import { fileURLToPath } from 'url'
import fs from 'fs'
import cheerio from 'cheerio'
import fetch from 'node-fetch'
import axios from 'axios'
import moment from 'moment-timezone'
import { en, es, id, ar, pt, de, it } from './languages/index.js'

global.owner = [
  ['573027134642', 'Luny_Network_Of', true]
]
global.mods = []
global.prems = []

global.gataJadibts = true
global.isBaileysFail = true

global.botNumberCode = "" 
global.confirmCode = "" 

global.lenguajeGB = es 

global.openai_key = 'sk-0'
global.openai_org_id = 'org-3'

global.baileys = '@whiskeysockets/baileys'

global.APIs = {
  lolhuman: { url: 'https://api.lolhuman.xyz', key: 'ed8ebb3c829172ffcc4e7d81' },
  skizo: { url: 'https://skizo.tech/api/', key: 'skizotech' },
  alyachan: { url: 'https://api.alyachan.dev', key: 'alyachan' },
  exonity: { url: 'https://exonity.tech/', key: 'exonity' },
  ryzendesu: { url: 'https://api.ryzendesu.vip', key: 'ryzendesu' },
  neoxr: { url: 'https://api.neoxr.eu', key: 'neoxr' },
  davidcyriltech: { url: 'https://api.davidcyriltech.my.id', key: 'davidcyriltech' },
  dorratz: { url: 'https://api.dorratz.com', key: 'dorratz' },
  siputzx: { url: 'https://api.siputzx.my.id', key: 'siputzx' },
  vreden: { url: 'https://api.vreden.web.id', key: 'vreden' },
  delirius: { url: 'https://delirius-api-oficial.vercel.app', key: 'delirius' },
  fgmods: { url: 'https://api.fgmods.xyz', key: 'fgmods' },
  popcat: { url: 'https://api.popcat.xyz', key: '' }
}

global.mods = []
global.cheerio = cheerio
global.fs = fs
global.fetch = fetch
global.axios = axios
global.moment = moment

// 👇 AQUÍ CAMBIAS EL NOMBRE DE TU BOT Y TU AUTOR
global.packname = 'AlyaBot-MD 🤍'
global.author = 'Luny_Network_Of'
global.policyGB = 'github.com/GataNina-Tech/GataBotLite-MD'

global.official = [
  ['573027134642', 'Luny_Network_Of', 1],
  ['573147616444', 'Desarrollador Oficial 💻', 1],
  ['5214434703586', 'Customer Support Oficial 💻', 1],
  ['5521989092076', 'Desarrolladora Oficial 💻', 1]
]

global.mail = '' 
global.desc = '' 
global.desc2 = '' 
global.country = '' 

global.vs = '1.4.0'
global.vsJB = '5.0 (beta)'
global.gt = 'AlyaBot-MD'

global.wm = 'AlyaBot-MD 🤍 : Luny_Network_Of'
global.igfg = 'AlyaBot-MD'
global.nomorown = owner[0][0]

global.htki = '––––––『'
global.htka = '』––––––'
global.htjava = '⫹⫺'
global.correct = '✔'
global.fault = '💔'
global.alert = '⚠️'
global.sending = '📋'
global.sent = '✅'
global.notsent = '❌'
global.waitemot = '⏳'
global.waitemot2 = '⌛'

// redes
global.tk = 'https://www.tiktok.com/@gatanina_oficial'
global.ths = 'https://www.threads.net/'
global.yt = 'https://youtube.com/@gatanina'
global.yt2 = 'https://youtu.be/Ko019wvWioA'
global.ig = 'https://www.instagram.com/gata_dios'
global.md = 'https://github.com/GataNina-Tech/GataBotLite-MD'
global.fb = 'https://www.facebook.com/'
global.paypal = 'https://paypal.me/OficialGB'
global.asistencia = 'https://wa.me/message/RGEYAZ73ODUVA1'
global.tg = 'https://t.me/globalgb' 

// canales
global.canal1 = "https://whatsapp.com/channel/..."
global.canal2 = "https://whatsapp.com/channel/..."
global.canal3 = "https://whatsapp.com/channel/..."
global.canal4 = "https://whatsapp.com/channel/..."
global.canal5 = "https://whatsapp.com/channel/..."

global.nna = 'https://whatsapp.com/channel/...'
global.nn2 = 'https://t.me/globalgb'
global.nna2 = 'https://chat.whatsapp.com/...'
global.nn = 'https://chat.whatsapp.com/...'
global.nnnt = 'https://chat.whatsapp.com/...'
global.nnntt = 'https://chat.whatsapp.com/...'
global.nnnttt = 'https://chat.whatsapp.com/...'
global.nnntttt = 'https://chat.whatsapp.com/...'
global.nnntttt1 = 'https://chat.whatsapp.com/...'
global.nnntttt2 = 'https://chat.whatsapp.com/...'
global.nnntttt3 = 'https://chat.whatsapp.com/...'
global.nnntttt4 = 'https://chat.whatsapp.com/...'
global.nnntttt5 = 'https://chat.whatsapp.com/...'

// Imágenes locales
import { readFileSync, existsSync } from 'fs'

// Función segura que verifica si el archivo existe antes de leerlo
const safeRead = (path) => {
  try {
    if (existsSync(path)) {
      return readFileSync(path)
    }
  } catch (e) {}
  return null
}

// Aplicamos la protección a tus imágenes
global.menuImage = safeRead('./menu.jpg')
global.imagen2 = safeRead('./src/menu_v2.jpg')
global.imagen3 = safeRead('./src/menu_3.jpg')
global.imagen4 = safeRead('./src/menu_4.jpg')

global.imagen5 = safeRead('./src/menu_5.jpg')
global.imagen6 = safeRead('./src/menu_6.jpg')
global.imagen7 = safeRead('./src/menu_7.jpg')
global.imagen8 = safeRead('./src/menu_8.jpg')
global.imagen9 = safeRead('./src/menu_9.jpg')
global.imagen10 = safeRead('./src/menu_10.jpg')
global.imagen11 = safeRead('./src/menu_11.jpg')
global.imagen12 = safeRead('./src/menu_12.jpg')
global.imagen13 = safeRead('./src/menu_13.jpg')


// Imágenes en la nube
global.img = 'https://i.imgur.com/AwlLE96.jpeg'
global.img2 = 'https://i.imgur.com/p182Ycm.jpeg'
global.img3 = 'https://i.imgur.com/01Z4a4v.jpeg'
global.img5 = 'https://i.imgur.com/8Ou41qC.jpeg'
global.img6 = 'https://i.imgur.com/3zSj4W8.jpeg'
global.img7 = 'https://i.imgur.com/WY4Y476.jpeg'
global.img8 = 'https://i.imgur.com/qCO90tI.jpeg'
global.img9 = 'https://i.imgur.com/dWk711H.jpeg'
global.img10 = 'https://i.imgur.com/T43Y48A.jpeg'
global.img11 = 'https://i.imgur.com/jquvC9B.jpeg'
global.img12 = 'https://i.imgur.com/mp44C27.jpeg'
global.img13 = 'https://i.imgur.com/00H8x4n.jpeg'
global.img14 = 'https://i.imgur.com/jfL8Y3u.jpeg'
global.img15 = 'https://i.imgur.com/Dz1J1kK.jpeg'
global.img17 = 'https://i.imgur.com/Y36Z3Wn.jpeg'
global.img18 = 'https://i.imgur.com/kaX7C7G.jpeg'
global.img19 = 'https://i.imgur.com/7yG481N.jpeg'
global.img20 = 'https://i.imgur.com/qcO90tI.jpeg'
global.img21 = 'https://i.imgur.com/3f4Y476.jpeg'

global.welgata = [ig, yt2, yt2, ig, md]
global.redesMenu = [nna, nn2, nn, nnn]
global.gataMenu = [img, img2, img6, img12, img13, img14, img17, img18, img19, img20, img21]
global.gataImg = [imagen1, imagen2, imagen3, imagen4, imagen5, imagen6, imagen7, imagen8, imagen9, imagen10, imagen11, imagen12, imagen13]
global.accountsgb = [canal1, canal2, canal3]

global.multiplier = 60 

global.ch = {
  ch1: '120363336642332098@newsletter',
  ch2: '120363160031023229@newsletter',
  ch3: '120363169294281316@newsletter',
  ch4: '120363203805910750@newsletter',
  ch5: '120363302472386010@newsletter',
  ch6: '120363301598733462@newsletter',
  ch7: '120363190430436554@newsletter',
  ch8: '120363374372683775@newsletter',
  ch9: '120363167110224268@newsletter',
  ch10: '120363323882134704@newsletter',
  ch11: '120363370415738881@newsletter',
}

let file = fileURLToPath(import.meta.url)
watchFile(file, () => {
  unwatchFile(file)
  console.log(chalk.redHeader("Update 'config.js'"))
  import(`${file}?update=${Date.now()}`)
})
