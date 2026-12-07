export function validTask(body){return typeof body.title==='string' && body.title.trim().length>0 && ['To do','In progress','Done'].includes(body.status||'To do');}
