import * as T from "three";
export const runX=(z:number)=>1030+5*Math.sin((z-450)*Math.PI/60);
export function snowHeight(x:number,z:number){
 if(z<422||z>570||x<990||x>1070)return 0;
 const t=T.MathUtils.smoothstep;
 return 36*t(z,422,450)*(1-t(z,450,570))*(1-t(Math.abs(x-1030),16,40));
}
export const gates=[-2.8,2.4,1,-2.5,-1,2.6,0].map((lane,i)=>({z:464+i*16,lane}));
