// RLE: first input line is a count header; every following line is run-length
// encoded on its own (runs never cross a newline, newlines pass through).
f=require('fs');p=process.env;I=p.MAKEFUN_INPUT_DIR||'/input';O=p.MAKEFUN_OUTPUT_DIR||'/output';i=f.readdirSync(I).find(x=>x.endsWith('.in'))||f.readdirSync(I)[0];t=f.readFileSync(I+'/'+i,'utf8');t=t.slice(t.indexOf('\n')+1).replace(/(.)\1*/g,(m,c)=>m.length+c);f.mkdirSync(O,{recursive:true});f.writeFileSync(O+'/'+i.slice(0,-2)+'out',t)
