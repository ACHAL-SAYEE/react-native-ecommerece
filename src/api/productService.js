import api from './api';

export async function fetchProducts(payload) {
  console.log("payload ",payload)
  const res = await fetch(
    'https://catalog-management-system-dev-ak3ogf6zea-uc.a.run.app/cms/product/v2/filter/product',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json',
        "accept":'application/json',
        "x-internal-call":"true"
       },
      body:JSON.stringify(payload)
    },
  );
  if(res.ok){
    const data=await res.json()
    console.log("data ",data)
 return data.data;
  }
  else{
    const data=await res.json()
    console.log("data ",data)
return {}
  }
}
