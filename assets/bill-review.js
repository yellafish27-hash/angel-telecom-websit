/* Campaign labels stay with the review request, without cookies or visitor IDs. */
(()=>{
  'use strict';
  const form=document.getElementById('request-review');
  if(!form)return;
  const params=new URLSearchParams(location.search);
  const fields={
    utm_source:'enquiry_source',
    utm_medium:'enquiry_medium',
    utm_campaign:'enquiry_campaign',
    utm_content:'enquiry_content'
  };
  Object.entries(fields).forEach(([parameter,name])=>{
    const value=params.get(parameter);
    // Accept campaign labels only. Do not copy arbitrary URLs or personal details.
    if(!value||!/^[a-z0-9_-]{1,80}$/i.test(value))return;
    const input=form.elements.namedItem(name);
    if(input)input.value=value;
  });
  const cashback=form.elements.namedItem('cashback_interest');
  if(cashback&&params.get('interest')==='cashback')cashback.checked=true;
  const attachment=form.elements.namedItem('attachment');
  if(attachment){
    attachment.addEventListener('change',()=>{
      const file=attachment.files&&attachment.files[0];
      attachment.setCustomValidity(file&&file.size>10*1024*1024
        ?'Please choose a bill smaller than 10MB, or request a review without uploading one.'
        :'');
    });
  }
})();
