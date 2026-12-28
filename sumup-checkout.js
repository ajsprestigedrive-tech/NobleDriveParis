export default async function handler(req,res){
 res.setHeader('Access-Control-Allow-Origin','https://noble-drive-paris.fr');
 res.setHeader('Access-Control-Allow-Methods','POST, OPTIONS');
 res.setHeader('Access-Control-Allow-Headers','Content-Type');
 if(req.method==='OPTIONS')return res.status(204).end();
 if(req.method!=='POST')return res.status(405).json({error:'method'});
 const amount=Number(req.body?.amount||0);
 if(!amount||amount<1||amount>2000)return res.status(400).json({error:'amount'});
 const r=await fetch('https://api.sumup.com/v0.1/checkouts',{method:'POST',headers:{Authorization:`Bearer ${process.env.SUMUP_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({checkout_reference:'NDP-'+Date.now(),amount,currency:'EUR',merchant_code:process.env.SUMUP_MERCHANT_CODE,description:'Course Noble Drive Paris',redirect_url:'https://noble-drive-paris.fr/?paiement=ok',hosted_checkout:{enabled:true}})});
 const d=await r.json();
 if(!r.ok||!d.hosted_checkout_url)return res.status(502).json({error:'sumup'});
 return res.status(200).json({url:d.hosted_checkout_url});
}
