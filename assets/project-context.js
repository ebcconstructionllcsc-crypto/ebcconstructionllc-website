(() => {
 const params=new URLSearchParams(location.search);
 const projects={"driveway":["Concrete driveway","Entrada de concreto"],"patio":["Concrete patio extension","Ampliación de patio de concreto"],"walkway":["Concrete access beside the home","Acceso de concreto junto a la casa"],"walls":["Curved block wall with lighting","Muro curvo de bloques con iluminación"],"sod":["Backyard sod installation","Instalación de pasto en patio"],"welding":["Welding on site","Soldadura en sitio"]};
 const services={"retaining-walls":["Retaining or landscape block wall","Muro de contención o jardín"],"builders-contractors":["Concrete quote for a builder or general contractor","Cotización de concreto para constructor o contratista general"],"california-style":["California-style concrete","Concreto estilo California"],"concrete-driveways":["Driveways & extensions","Entradas y ampliaciones"],"concrete-patios":["Concrete patios","Patios de concreto"],"concrete-slabs":["Slabs & foundations","Losas y cimentaciones"],"concrete-walkways":["Sidewalks & steps","Pasillos y escalones"]};
 const project=params.get('project'), interest=params.get('interest');
 const selected=(Object.hasOwn(projects,project)&&projects[project]) || (Object.hasOwn(services,interest)&&services[interest]);
 const areas={"cleveland-county-nc":"Cleveland County, North Carolina","greenville-county-sc": "Greenville County, South Carolina", "spartanburg-county-sc": "Spartanburg County, South Carolina", "pickens-county-sc": "Pickens County, South Carolina", "anderson-county-sc": "Anderson County, South Carolina", "laurens-county-sc": "Laurens County, South Carolina", "oconee-county-sc": "Oconee County, South Carolina", "cherokee-county-sc": "Cherokee County, South Carolina", "union-county-sc": "Union County, South Carolina", "greenwood-county-sc": "Greenwood County, South Carolina", "abbeville-county-sc": "Abbeville County, South Carolina", "henderson-county-nc": "Henderson County, North Carolina", "polk-county-nc": "Polk County, North Carolina", "transylvania-county-nc": "Transylvania County, North Carolina", "rutherford-county-nc": "Rutherford County, North Carolina", "jackson-county-nc": "Jackson County, North Carolina", "buncombe-county-nc": "Buncombe County, North Carolina", "hart-county-ga": "Hart County, Georgia", "franklin-county-ga": "Franklin County, Georgia", "stephens-county-ga": "Stephens County, Georgia", "habersham-county-ga": "Habersham County, Georgia", "banks-county-ga": "Banks County, Georgia", "rabun-county-ga": "Rabun County, Georgia"};
 const locationName=(params.get('location') || '').trim().slice(0,180);
 const region=params.get('region') || '';
 const supplied=locationName && (locationName+(/^[A-Z]{2}$/.test(region)?', '+region:'')).slice(0,180);
 const area=supplied || (Object.hasOwn(areas,params.get('area'))?areas[params.get('area')]:null);
 const field=document.querySelector('#project');
 if((!selected&&!area)||!field)return;
 let last='';
 function sync(){const es=document.documentElement.lang==='es';const next=(selected?(es?'Me interesa: ':'I am interested in: ')+selected[es?1:0]+'.\n':'')+(area?(es?'Ubicación del proyecto: ':'Project location: ')+area+'.\n':'');if(!field.value||field.value===last){field.value=next;last=next;}}
 sync();window.addEventListener('ebc:languagechange',sync);
})();
