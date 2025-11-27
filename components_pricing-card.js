const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host{display:block;max-width:420px;font-family:system-ui,Segoe UI,Roboto,Arial}
    .card{background:#fff;border-radius:12px;padding:18px;box-shadow:0 8px 24px rgba(15,23,42,0.08);}
    .title{font-size:20px;margin:0 0 6px 0;font-weight:700}
    .price{color:green;margin:0 0 12px 0}
    ul{list-style:none;padding:0;margin:0 0 12px 0}
    li{padding:8px 4px;border-bottom:1px solid #f1f5f9;text-align:left}
    button{background:#0b74de;color:#fff;padding:12px;border-radius:8px;border:none;width:100%;cursor:pointer;font-weight:600}
    button:focus{outline:3px solid rgba(11,116,222,0.18)}
  </style>
  <div class="card" part="card">
    <h3 class="title" part="title"></h3>
    <div class="price" part="price"></div>
    <ul class="features" part="features"></ul>
    <button part="action">Start Trial</button>
  </div>
`;

class PricingCard extends HTMLElement{
  constructor(){
    super();
    this._shadow = this.attachShadow({mode:'open'});
    this._shadow.appendChild(template.content.cloneNode(true));
    this._titleEl = this._shadow.querySelector('.title');
    this._priceEl = this._shadow.querySelector('.price');
    this._featuresEl = this._shadow.querySelector('.features');
    this._button = this._shadow.querySelector('button');
    this._onClick = this._onClick.bind(this);
  }

  static get observedAttributes(){
    return ['title','price','features','button-text'];
  }

  attributeChangedCallback(name, oldVal, newVal){
    if(oldVal===newVal) return;
    switch(name){
      case 'title': this._titleEl.textContent = newVal; break;
      case 'price': this._priceEl.textContent = newVal; break;
      case 'features': this._renderFeatures(newVal); break;
      case 'button-text': this._button.textContent = newVal || 'Start Trial'; break;
    }
  }

  connectedCallback(){
    // initialize from markup if attributes were present
    if(this.hasAttribute('title')) this._titleEl.textContent = this.getAttribute('title');
    if(this.hasAttribute('price')) this._priceEl.textContent = this.getAttribute('price');
    if(this.hasAttribute('features')) this._renderFeatures(this.getAttribute('features'));
    if(this.hasAttribute('button-text')) this._button.textContent = this.getAttribute('button-text');

    // support declarative inner <li> nodes as fallback
    if(this.children.length && !this.hasAttribute('features')){
      const lis = Array.from(this.querySelectorAll('li')).map(li=>li.textContent.trim());
      if(lis.length) this._renderFeatures(lis.join(','));
    }

    this._button.addEventListener('click', this._onClick);
  }

  disconnectedCallback(){
    this._button.removeEventListener('click', this._onClick);
  }

  _renderFeatures(csv){
    // accept comma-separated string or array
    let items = [];
    if(Array.isArray(csv)) items = csv;
    else items = String(csv).split(',').map(s=>s.trim()).filter(Boolean);
    this._featuresEl.innerHTML = '';
    for(const it of items){
      const li = document.createElement('li');
      li.textContent = it;
      this._featuresEl.appendChild(li);
    }
  }

  _onClick(){
    const eventDetail = {
      title: this.getAttribute('title') || this._titleEl.textContent,
      price: this.getAttribute('price') || this._priceEl.textContent
    };
    this.dispatchEvent(new CustomEvent('start-trial',{detail:eventDetail,bubbles:true,composed:true}));
  }
}

customElements.define('pricing-card', PricingCard);
export default PricingCard;
