const {writeFileSync, mkdirSync} = require('fs')
//Esto es para crear los archivos de environments en caso de que alguien se descargue de Git y como no se suben los archivos pues para que se sepa.
require('dotenv').config();

const claveSecreta = process.env['API_KEY_MAP_TILER'];

const targetPath= './src/environments/environment.ts'
const targetPathDev= './src/environments/environment.development.ts'

if(!claveSecreta){
  throw new Error ('API_KEY_MAP_TILER no existe')
}

const envFileContent = `
export const environment = {
  API_KEY_MAP_TILER: "${claveSecreta}"
};
`

mkdirSync('./scr/environments', {recursive: true})

writeFileSync(targetPath,envFileContent)
writeFileSync(targetPathDev,envFileContent)
