// Remove only light pixels connected to an image edge. Enclosed whites stay intact.
export function removeLightBackground(data,width,height,threshold=235,{all=false}={}) {
 const out=new Uint8ClampedArray(data),seen=new Uint8Array(width*height),queue=new Uint32Array(width*height);
 let head=0,tail=0;
 const visit=i=>{if(seen[i])return;seen[i]=1;const p=i*4,r=out[p],g=out[p+1],b=out[p+2];
  if(out[p+3]<16||(Math.min(r,g,b)>=threshold&&Math.max(r,g,b)-Math.min(r,g,b)<35)){queue[tail++]=i;out[p+3]=0;}};
 if(all){for(let i=0;i<width*height;i++)visit(i);return out;}
 for(let x=0;x<width;x++){visit(x);visit((height-1)*width+x);}
 for(let y=0;y<height;y++){visit(y*width);visit(y*width+width-1);}
 while(head<tail){const i=queue[head++],x=i%width;if(x)visit(i-1);if(x<width-1)visit(i+1);if(i>=width)visit(i-width);if(i<width*(height-1))visit(i+width);}
 return out;
}
export function artworkBounds(data,width,height) {
 let left=width,top=height,right=-1,bottom=-1;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++)if(data[(y*width+x)*4+3]>16){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}
 return right<0?null:{left,top,width:right-left+1,height:bottom-top+1};
}
