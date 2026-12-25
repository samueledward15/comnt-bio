#include <math.h>
/* orthographic z-buffer; v: x,y (px), z (toward viewer); n: normals */
void ras(const float*v,const float*n,const int*t,int nt,int id,int W,int H,float*zb,int*ib,float*nb){
 for(int i=0;i<nt;i++){const int*q=t+3*i;const float*a=v+3*q[0],*b=v+3*q[1],*c=v+3*q[2];
  float ar=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]); if(fabsf(ar)<1e-9)continue;
  int x0=floorf(fminf(a[0],fminf(b[0],c[0]))),x1=ceilf(fmaxf(a[0],fmaxf(b[0],c[0]))),y0=floorf(fminf(a[1],fminf(b[1],c[1]))),y1=ceilf(fmaxf(a[1],fmaxf(b[1],c[1])));
  if(x0<0)x0=0;if(y0<0)y0=0;if(x1>=W)x1=W-1;if(y1>=H)y1=H-1;
  for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){float w1=((x-a[0])*(c[1]-a[1])-(y-a[1])*(c[0]-a[0]))/ar,w2=((b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]))/ar,w0=1-w1-w2;
   if(w0<-1e-4||w1<-1e-4||w2<-1e-4)continue;float z=w0*a[2]+w1*b[2]+w2*c[2];int k=y*W+x;if(z<=zb[k])continue;zb[k]=z;ib[k]=id;
   for(int j=0;j<3;j++)nb[3*k+j]=w0*n[3*q[0]+j]+w1*n[3*q[1]+j]+w2*n[3*q[2]+j];}}}
