// Flat FLRW display model, not a method of estimating local ship travel times.
// Integrate in scale factor a. A table avoids one integration per plotted source.
const steps=32768,H0=67.4,matter=.315,radiation=.000092,dark=1-matter-radiation;
const c=299792.458;
const conformal=new Float64Array(steps+1),age=new Float64Array(steps+1);
for(let i=steps-1;i>=0;i--){
  const a=(i+.5)/steps;
  const ds=1/(steps*Math.sqrt(radiation+matter*a+dark*a**4));
  conformal[i]=conformal[i+1]+ds;age[i]=age[i+1]+ds*a;
}
const convert=table=>z=>{
  const t=steps/(1+Math.max(0,z)),i=Math.floor(t);
  return i>=steps?0:table[i]+(table[i+1]-table[i])*(t-i);
};
const comoving=convert(conformal),lightTime=convert(age);
export const mpcToGly=3.261563777e-3;
export const distanceMpc=z=>comoving(z)*c/H0;
export const lookbackGyr=z=>lightTime(z)*977.7922/H0;
export const horizonGly=distanceMpc(Infinity)*mpcToGly;
export const cmbGly=distanceMpc(1090)*mpcToGly;
