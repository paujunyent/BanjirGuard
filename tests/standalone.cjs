// Assemble the child-friendly mode as a single offline HTML file. No backend here.
const fs=require('node:fs')
const read=name=>fs.readFileSync('frontend/'+name,'utf8')
const code=n=>read(n+'.mjs').replace(/^import .*$/gm,'').replace(/^export /gm,'')
// Keep quiz and sound module state private, just like the server version.
const js=[code('infiltration-model'),'const {soilKinds,soilFactor}=(()=>{'+code('infiltration')+';return {soilKinds,soilFactor}})();',code('island'),code('blocks'),code('scene').replace(/\bicons\b/g,'tileImages'),
 code('owl'),code('advisor-model'),'const advise=(()=>{'+code('advisor')+';return advise})();','const {route,mark}=(()=>{'+code('trail')+';return {route,mark}})();','const {ambience,hoot}=(()=>{'+code('sound')+';return {ambience,hoot}})();','const quiz=(()=>{'+code('quiz')+';return quiz})();',code('play')].join('\n')
if(js.includes('lab.html'))throw Error('Link to separate server detected')
const html=read('index.html').replace('<link rel="stylesheet" href="play.css">',()=>'<style>'+read('play.css')+'</style>').replace('<script type="module" src="play.mjs"></script>',()=>'<script type="module">\n'+js+'\n</script>')
fs.writeFileSync('Pulau-Hujan.html',html)
