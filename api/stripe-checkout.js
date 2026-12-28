export default async function handler(req,res){
 res.setHeader('Access-Control-Allow-Origin','https://noble-drive-paris.fr');
 res.setHeader('Access-Control-Allow-Methods','POST, OPTIONS');
 res.setHeader('Access-Control-Allow-Headers','Content-Type');
 if(req.method==='OPTIONS') return res.status(204).end();
 if(req.method!=='POST') return res.status(405).json({error:'method'});
 const amount=Number(req.body?.amount||0);
 if(!amount||amount<1||amount>2000) return res.status(400).json({error:'amount'});
 const body=new URLSearchParams({mode:'payment',success_url:'https://noble-drive-paris.fr/?paiement=ok',cancel_url:'https://noble-drive-paris.fr/?paiement=annule','line_items[0][price_data][currency]':'eur','line_items[0][price_data][product_data][name]':'Course Noble Drive Paris','line_items[0][price_data][unit_amount]':String(Math.round(amount*100)),'line_items[0][quantity]':'1'});
 const r=await fetch('https://api.stripe.com/v1/checkout/sessions',{method:'POST',headers:{Authorization:`Bearer ${process.env.STRIPE_SECRET_KEY}`,'Content-Type':'application/x-www-form-urlencoded'},body});
 const d=await r.json();
 if(!r.ok) return res.status(502).json({error:'stripe'});
 return res.status(200).json({url:d.url});
}
