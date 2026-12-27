/*
	ubuttons - estilo "metal": borda de metal liquido animada

	Portado do MetalFx do MinUI (que porta o metal-fx de Jakub Antalik, MIT;
	licenca em assets/licenses/metal-fx.txt).
	No original o metal e' um shader WebGL "plasma": quatro ondas de seno
	entortadas por ruido fbm, passadas por uma paleta de cinco cores, com
	borrao de 5 amostras, contraste (pow 1,3) e vinheta. Aqui a mesma conta
	roda em JS so' no contorno de cada botao: as cores viram um conic-gradient
	recortado por uma mascara SVG (o anel), sem canvas.

	Camadas dentro de cada button.ubutton_unit (de baixo para cima):
		.ubutton_metal_glow     halo + reflexo de luz no ponto mais claro do anel
		.ubutton_metal_surface  superficie do botao (esconde o halo por dentro)
		.ubutton_metal_ring     o anel de metal (conic-gradient + mascara SVG)
		.ubutton_metal_inner    filete escuro do circulo
		::before / ::after      brilho interno e filete claro da borda
		.ubutton_extra          conteudo (icone + label)

	Opcoes do componente (ubuttons(_sid, {...})):
		metal_preset:   'chromatic' (padrao), 'silver', 'gold'
		metal_theme:    'auto' (color-scheme do elemento ou do sistema), 'dark', 'light'
		metal_strength: 0..1, intensidade do efeito (padrao 1)
		metal_glow:     true/false, halo no ponto mais claro (padrao true)

	Um relogio unico (requestAnimationFrame a ~24 qps) atende todos os botoes
	e para sozinho quando nao sobra nenhum no DOM.
*/

	// presets da pagina original (so' as cinco primeiras cores entram no plasma)
	ubuttons_metal_presets = (function(){
		var _base = { direction: 80, speed: 1.2, intensity: 2, scale: 2.5, distortion: 0.3, complexity: 0.68, blur: 1, opacity: 1 };
		var _mk = function(_extra){ var _o = {}, _k; for(_k in _base) _o[_k] = _base[_k]; for(_k in _extra) _o[_k] = _extra[_k]; return _o; };
		return {
			chromatic: {
				dark:  _mk({ colors: ['#000000', '#aae8ff', '#c5fe9e', '#f7888d', '#0d0d0d'], scale: 1.6, vignette: 0.26, vigOpacity: 0.6 }),
				light: _mk({ colors: ['#ffffff', '#ffffff', '#ffffff', '#ffb3b3', '#adadad'], vignette: 0.24, vigOpacity: 0.16 })
			},
			silver: {
				dark:  _mk({ colors: ['#000000', '#dedede', '#747270', '#e5e5e5', '#0d0d0d'], vignette: 0.26, vigOpacity: 0.6, opacity: 0.88 }),
				light: _mk({ colors: ['#f6f6f6', '#ffffff', '#ffffff', '#f7f7f7', '#c9c9c9'], vignette: 0.2, vigOpacity: 0.26 })
			},
			gold: {
				dark:  _mk({ colors: ['#000000', '#ffffff', '#ffffff', '#f7d488', '#0d0d0d'], speed: 1, vignette: 0.26, vigOpacity: 0.6, opacity: 0.92 }),
				light: _mk({ colors: ['#fff8e1', '#fffbe0', '#ffffff', '#fff6d6', '#d2c7a7'], vignette: 0.22, vigOpacity: 0.24 })
			}
		};
	})();

	// constantes do material
	ubuttons_metal_const = {
		ref_w: 140, ref_h: 40,			// recorte de referencia do shader
		scale: { button: 1.6, circle: 1.3 },	// ampliacao do recorte por variante
		ring:  { button: 1, circle: 2 },	// espessura do anel (px)
		grid: 48,				// grade do campo de plasma
		samples: 120,				// amostras em volta do anel (uma a cada 3 graus)
		fps: 24,
		halo: { lumLo: 0.35, lumHi: 0.8, peak: 1, base: 0, dwell: 900, fadeIn: 320, fadeOut: 650 }
	};

	// instancias (chave = id do botao) e estado do relogio
	ubuttons_metal_list = {};
	ubuttons_metal_clock = { raf: 0, last: 0, time: 0, started: 0, fields: {}, rings: {}, seq: 0, io: null };


// ---------------------------------------------------------------- matematica do plasma

	function ubuttons_metal_clamp(_v, _lo, _hi){ return Math.min(_hi, Math.max(_lo, _v)); }
	function ubuttons_metal_fract(_x){ return _x - Math.floor(_x); }

	function ubuttons_metal_hex(_value){
		var _h = _value.replace('#', '');
		return [ parseInt(_h.slice(0, 2), 16) / 255, parseInt(_h.slice(2, 4), 16) / 255, parseInt(_h.slice(4, 6), 16) / 255 ];
	}

	// ruido simplex 2D (a mesma snoise do shader)
	function ubuttons_metal_snoise(_vx, _vy){
		var C0 = 0.211324865405187, C1 = 0.366025403784439, C2 = -0.577350269189626, C3 = 0.024390243902439;
		var _mod = function(_x){ return _x - Math.floor(_x / 289) * 289; };
		var _perm = function(_x){ return _mod((_x * 34 + 1) * _x); };
		var _ix = Math.floor(_vx + (_vx + _vy) * C1);
		var _iy = Math.floor(_vy + (_vx + _vy) * C1);
		var _x0x = _vx - _ix + (_ix + _iy) * C0;
		var _x0y = _vy - _iy + (_ix + _iy) * C0;
		var _i1x = _x0x > _x0y ? 1 : 0;
		var _i1y = 1 - _i1x;
		var _x1x = _x0x + C0 - _i1x, _x1y = _x0y + C0 - _i1y;
		var _x2x = _x0x + C2, _x2y = _x0y + C2;
		_ix = _mod(_ix); _iy = _mod(_iy);
		var _p0 = _perm(_perm(_iy) + _ix);
		var _p1 = _perm(_perm(_iy + _i1y) + _ix + _i1x);
		var _p2 = _perm(_perm(_iy + 1) + _ix + 1);
		var _m0 = Math.pow(Math.max(0.5 - (_x0x * _x0x + _x0y * _x0y), 0), 4);
		var _m1 = Math.pow(Math.max(0.5 - (_x1x * _x1x + _x1y * _x1y), 0), 4);
		var _m2 = Math.pow(Math.max(0.5 - (_x2x * _x2x + _x2y * _x2y), 0), 4);
		var _grad = function(_p, _m, _ax, _ay){
			var _x = 2 * ubuttons_metal_fract(_p * C3) - 1;
			var _h = Math.abs(_x) - 0.5;
			var _a0 = _x - Math.floor(_x + 0.5);
			return _m * (1.79284291400159 - 0.85373472095314 * (_a0 * _a0 + _h * _h)) * (_a0 * _ax + _h * _ay);
		};
		return 130 * (_grad(_p0, _m0, _x0x, _x0y) + _grad(_p1, _m1, _x1x, _x1y) + _grad(_p2, _m2, _x2x, _x2y));
	}

	function ubuttons_metal_fbm(_x, _y, _octaves){
		var _value = 0, _amp = 0.5;
		for(var _i = 0; _i < _octaves; _i++){
			_value += _amp * ubuttons_metal_snoise(_x, _y);
			_x *= 2; _y *= 2; _amp *= 0.5;
		}
		return _value;
	}

	// paleta de 5 paradas (0, 1/4, 1/2, 3/4, 1) com pesos gaussianos
	function ubuttons_metal_palette(_colors, _t, _out, _o){
		_t = ubuttons_metal_clamp(_t, 0, 1);
		_t = _t * _t * (3 - 2 * _t);
		var _total = 0.0001, _r = 0, _g = 0, _b = 0;
		for(var _i = 0; _i < 5; _i++){
			var _d = _t - _i * 0.25;
			var _w = Math.exp(-64 * _d * _d);
			_total += _w;
			_r += _colors[_i][0] * _w;
			_g += _colors[_i][1] * _w;
			_b += _colors[_i][2] * _w;
		}
		_out[_o] = _r / _total; _out[_o + 1] = _g / _total; _out[_o + 2] = _b / _total;
	}

	// campo de plasma do quadro (grade calculada sob demanda)
	function ubuttons_metal_field(_mode, _time){
		var _g = ubuttons_metal_const.grid;
		var _t = _time * _mode.speed;
		var _dir = (_mode.direction * Math.PI) / 180;
		return {
			mode: _mode, t: _t,
			colors: _mode.colors.map(ubuttons_metal_hex),
			driftX: Math.cos(_dir) * _t * 0.15,
			driftY: Math.sin(_dir) * _t * 0.15,
			freq: 3 + _mode.complexity * 8,
			octaves: Math.floor(3 + _mode.complexity * 4),
			data: new Float32Array(_g * _g * 3),
			done: new Uint8Array(_g * _g)
		};
	}

	function ubuttons_metal_cell(_f, _i, _j){
		var _g = ubuttons_metal_const.grid;
		var _k = _j * _g + _i;
		if(_f.done[_k]) return _k * 3;
		_f.done[_k] = 1;
		var _m = _f.mode, _t = _f.t, _freq = _f.freq;
		var _strength = _m.distortion * 2;
		var _px = (_i / (_g - 1) - 0.5) * _m.scale + _f.driftX;
		var _py = (_j / (_g - 1) - 0.5) * _m.scale + _f.driftY;
		var _val = Math.sin(_px * _freq + _t);
		_val += Math.sin(_py * _freq + _t * 1.3);
		_val += Math.sin((_px + _py) * _freq * 0.7 + _t * 0.7);
		_val += Math.sin(Math.sqrt(_px * _px + _py * _py) * _freq * 0.8 - _t * 1.5);
		var _wx = ubuttons_metal_fbm(_px + _t * 0.1, _py, _f.octaves) * _strength;
		var _wy = ubuttons_metal_fbm(_px, _py + _t * 0.12 + 5, _f.octaves) * _strength;
		_val += (_wx + _wy) * _m.distortion;
		_val = _val * 0.2 * _m.intensity + 0.5;
		ubuttons_metal_palette(_f.colors, _val, _f.data, _k * 3);
		return _k * 3;
	}

	// cor do campo em (u, v), bilinear
	function ubuttons_metal_lookup(_f, _u, _v, _out){
		var _g = ubuttons_metal_const.grid;
		var _x = ubuttons_metal_clamp(_u, 0, 1) * (_g - 1);
		var _y = ubuttons_metal_clamp(_v, 0, 1) * (_g - 1);
		var _i = Math.min(_g - 2, Math.floor(_x));
		var _j = Math.min(_g - 2, Math.floor(_y));
		var _fx = _x - _i, _fy = _y - _j;
		var _a = ubuttons_metal_cell(_f, _i, _j);
		var _b = ubuttons_metal_cell(_f, _i + 1, _j);
		var _d = ubuttons_metal_cell(_f, _i, _j + 1);
		var _e = ubuttons_metal_cell(_f, _i + 1, _j + 1);
		var _data = _f.data;
		for(var _c = 0; _c < 3; _c++){
			_out[_c] = (_data[_a + _c] + (_data[_b + _c] - _data[_a + _c]) * _fx) * (1 - _fy) + (_data[_d + _c] + (_data[_e + _c] - _data[_d + _c]) * _fx) * _fy;
		}
		return _out;
	}

	// cor final de um ponto: borrao de 5 amostras, contraste e vinheta
	function ubuttons_metal_shade(_f, _m, _u, _v, _res){
		var _r = _m.blur * 0.02;
		var _col = [0, 0, 0], _tap = [0, 0, 0];
		var _taps = [ [0, 0, 0.4], [_r, 0, 0.15], [-_r, 0, 0.15], [0, _r, 0.15], [0, -_r, 0.15] ];
		for(var _i = 0; _i < 5; _i++){
			ubuttons_metal_lookup(_f, _u + _taps[_i][0], _v + _taps[_i][1], _tap);
			_col[0] += _tap[0] * _taps[_i][2];
			_col[1] += _tap[1] * _taps[_i][2];
			_col[2] += _tap[2] * _taps[_i][2];
		}
		var _edge = Math.min(_u, 1 - _u, _v, 1 - _v);
		var _range = (40 / _res) * (1 + _m.vignette * 3);
		var _vig = ubuttons_metal_clamp((_edge * _edge) / (_range * _range), 0, 1);
		_vig = _vig * _vig * (3 - 2 * _vig);
		var _dim = 1 + (_vig - 1) * _m.vignette * _m.vigOpacity;
		return [ Math.pow(Math.max(0, _col[0]), 1.3) * _dim, Math.pow(Math.max(0, _col[1]), 1.3) * _dim, Math.pow(Math.max(0, _col[2]), 1.3) * _dim ];
	}

	// ponto do contorno (retangulo w x h com raio r) no angulo _a (0 = para cima, horario), relativo ao centro
	function ubuttons_metal_perimeter(_a, _w, _h, _r){
		var _dx = Math.sin(_a), _dy = -Math.cos(_a);
		var _hw = _w / 2, _hh = _h / 2;
		var _rr = Math.min(_r, _hw, _hh);
		var _t = Math.min(Math.abs(_dx) > 1e-9 ? _hw / Math.abs(_dx) : Infinity, Math.abs(_dy) > 1e-9 ? _hh / Math.abs(_dy) : Infinity);
		var _px = _dx * _t, _py = _dy * _t;
		if(_rr > 0 && Math.abs(_px) > _hw - _rr && Math.abs(_py) > _hh - _rr){
			// dentro do canto: intersecao do raio com o circulo do canto
			var _cx = (_px < 0 ? -1 : 1) * (_hw - _rr);
			var _cy = (_py < 0 ? -1 : 1) * (_hh - _rr);
			var _b = _dx * _cx + _dy * _cy;
			var _c = _cx * _cx + _cy * _cy - _rr * _rr;
			_t = _b + Math.sqrt(Math.max(0, _b * _b - _c));
			_px = _dx * _t; _py = _dy * _t;
		}
		return [_px, _py];
	}

	// cores do anel de uma instancia: SAMPLES cores [r,g,b] de 0 a 360 graus
	function ubuttons_metal_ring_samples(_f, _m, _w, _h, _r, _scale){
		var _k = ubuttons_metal_const;
		var _cropW = Math.min(1, _w / (_k.ref_w * _scale));
		var _cropH = Math.min(1, _h / (_k.ref_h * _scale));
		var _res = 96 * Math.min(2, window.devicePixelRatio || 1);
		var _out = new Array(_k.samples);
		for(var _i = 0; _i < _k.samples; _i++){
			var _p = ubuttons_metal_perimeter((_i / _k.samples) * Math.PI * 2, _w, _h, _r);
			// y da tela para baixo, y do shader para cima
			_out[_i] = ubuttons_metal_shade(_f, _m, 0.5 + (_p[0] / _w) * _cropW, 0.5 - (_p[1] / _h) * _cropH, _res);
		}
		return _out;
	}

	function ubuttons_metal_rgb(_c){
		var _ch = function(_v){ return Math.round(ubuttons_metal_clamp(_v, 0, 1) * 255); };
		return 'rgb(' + _ch(_c[0]) + ',' + _ch(_c[1]) + ',' + _ch(_c[2]) + ')';
	}
	function ubuttons_metal_luminance(_c){ return 0.2126 * _c[0] + 0.7152 * _c[1] + 0.0722 * _c[2]; }

	// amostras -> conic-gradient()
	function ubuttons_metal_gradient(_samples){
		var _step = 360 / _samples.length;
		var _stops = [];
		for(var _i = 0; _i < _samples.length; _i++) _stops.push(ubuttons_metal_rgb(_samples[_i]) + ' ' + (_i * _step).toFixed(1) + 'deg');
		_stops.push(ubuttons_metal_rgb(_samples[0]) + ' 360deg');
		return 'conic-gradient(' + _stops.join(', ') + ')';
	}

	// mascara SVG (data URL) do contorno arredondado w x h, raio r, espessura ring
	function ubuttons_metal_mask(_w, _h, _r, _ring){
		var _half = _ring / 2;
		var _rx = Math.max(0, Math.min(_r, _w / 2, _h / 2) - _half);
		var _svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + _w + '" height="' + _h + '" viewBox="0 0 ' + _w + ' ' + _h + '">'
			+ '<rect x="' + _half + '" y="' + _half + '" width="' + Math.max(0, _w - _ring) + '" height="' + Math.max(0, _h - _ring) + '" rx="' + _rx + '" '
			+ 'fill="none" stroke="#000" stroke-width="' + _ring + '"/></svg>';
		return 'url("data:image/svg+xml,' + encodeURIComponent(_svg) + '")';
	}

	function ubuttons_metal_mode(_preset, _theme){
		var _p = ubuttons_metal_presets[_preset] || ubuttons_metal_presets.chromatic;
		return _p[_theme] || _p.dark;
	}

	// amostras no instante t; campo e aneis iguais sao calculados uma vez por quadro
	function ubuttons_metal_samples_at(_preset, _theme, _t, _w, _h, _r, _scale){
		var _clk = ubuttons_metal_clock;
		var _fkey = _preset + ':' + _theme + ':' + _t.toFixed(3);
		var _field = _clk.fields[_fkey];
		if(!_field) _field = _clk.fields[_fkey] = ubuttons_metal_field(ubuttons_metal_mode(_preset, _theme), _t);
		var _key = _fkey + ':' + _w + ':' + _h + ':' + _r + ':' + _scale;
		var _hit = _clk.rings[_key];
		if(!_hit) _hit = _clk.rings[_key] = ubuttons_metal_ring_samples(_field, _field.mode, _w, _h, _r, _scale);
		return _hit;
	}

	// "dark" ou "light": color-scheme do elemento ou preferencia do sistema
	function ubuttons_metal_theme(_node){
		var _scheme = _node ? getComputedStyle(_node).colorScheme : '';
		if(_scheme == 'dark' || _scheme == 'light') return _scheme;
		return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
	}


// ---------------------------------------------------------------- halo

	// o brilho mora no ponto mais claro do anel; quando outro ponto fica bem mais
	// claro ele some devagar e reaparece no novo lugar (nunca desliza)
	function ubuttons_metal_halo_step(_st, _samples, _ms){
		var _H = ubuttons_metal_const.halo;
		var _best = 0, _bestLum = -1, _n = _samples.length;
		for(var _i = 0; _i < _n; _i++){
			var _lum = ubuttons_metal_luminance(_samples[_i]);
			if(_lum > _bestLum){ _bestLum = _lum; _best = _i; }
		}
		var _dt = _st.last ? Math.min(100, _ms - _st.last) : 0;
		_st.last = _ms;
		if(_st.index == null){ _st.index = _best; _st.since = _ms; }
		var _here = ubuttons_metal_luminance(_samples[_st.index]);
		var _gap = Math.abs(_best - _st.index);
		var _far = Math.min(_gap, _n - _gap) > _n / 12;
		if(!_st.leaving && _ms - _st.since > _H.dwell && _far && _bestLum > _here + 0.12) _st.leaving = true;
		if(_st.leaving){
			_st.opacity = Math.max(0, _st.opacity - _dt / _H.fadeOut);
			if(_st.opacity === 0){ _st.leaving = false; _st.index = _best; _st.since = _ms; }
		}else{
			var _target = _H.base + (_H.peak - _H.base) * ubuttons_metal_clamp((_here - _H.lumLo) / (_H.lumHi - _H.lumLo), 0, 1);
			var _rate = _dt / (_target > _st.opacity ? _H.fadeIn : _H.fadeOut);
			_st.opacity += Math.max(-_rate, Math.min(_rate, _target - _st.opacity));
		}
		return _st;
	}

	function ubuttons_metal_halo_place(_inst, _samples, _opacity){
		var _n = ubuttons_metal_const.samples;
		var _a = (_inst.halo.index / _n) * Math.PI * 2;
		var _p = ubuttons_metal_perimeter(_a, _inst.w, _inst.h, _inst.r);
		var _pa = ubuttons_metal_perimeter(_a - 0.05, _inst.w, _inst.h, _inst.r);
		var _pb = ubuttons_metal_perimeter(_a + 0.05, _inst.w, _inst.h, _inst.r);
		var _angle = (Math.atan2(_pb[1] - _pa[1], _pb[0] - _pa[0]) * 180) / Math.PI;
		var _tr = 'translate(' + (_inst.w / 2 + _p[0]).toFixed(1) + 'px, ' + (_inst.h / 2 + _p[1]).toFixed(1) + 'px) translate(-50%, -50%) rotate(' + _angle.toFixed(1) + 'deg)';
		_inst.haloEl.style.transform = _tr;
		_inst.haloEl.style.background = ubuttons_metal_rgb(_samples[_inst.halo.index]);
		_inst.haloEl.style.opacity = _opacity.toFixed(3);
		_inst.catchEl.style.transform = _tr;
		_inst.catchEl.style.opacity = _opacity.toFixed(3);
	}


// ---------------------------------------------------------------- instancias

	// HTML das camadas do metal (inserido logo apos a abertura do <button>)
	function ubuttons_metal_layers(){
		return '<span class="ubutton_metal_glow" aria-hidden="true"><span class="ubutton_metal_halo"></span><span class="ubutton_metal_catch"></span></span>'
			+ '<span class="ubutton_metal_surface" aria-hidden="true"></span>'
			+ '<span class="ubutton_metal_ring" aria-hidden="true"></span>'
			+ '<span class="ubutton_metal_inner" aria-hidden="true"></span>';
	}

	// procurar botoes metal ainda nao animados e registra-los
	function ubuttons_metal_scan(){
		if(typeof document == 'undefined') return 0;
		ubuttons_metal_prune();
		var _btns = document.querySelectorAll('div.ubuttons_metal button.ubutton_unit');
		var _added = 0;
		for(var _i = 0; _i < _btns.length; _i++){
			var _b = _btns[_i];
			if(_b.getAttribute('data-ubm')) continue;
			if(!_b.querySelector('.ubutton_metal_ring')) continue;
			var _box = _b.parentNode;
			var _key = 'ubm' + (++ubuttons_metal_clock.seq);
			_b.setAttribute('data-ubm', _key);
			var _strength = parseFloat(_box.getAttribute('data-metal-strength'));
			ubuttons_metal_list[_key] = {
				key: _key,
				dom: _b,
				ringEl: _b.querySelector('.ubutton_metal_ring'),
				haloEl: _b.querySelector('.ubutton_metal_halo'),
				catchEl: _b.querySelector('.ubutton_metal_catch'),
				preset: _box.getAttribute('data-metal-preset') || 'chromatic',
				theme: _box.getAttribute('data-metal-theme') || 'auto',
				strength: isNaN(_strength) ? 1 : ubuttons_metal_clamp(_strength, 0, 1),
				glow: _box.getAttribute('data-metal-glow') !== '0',
				visible: true,
				w: 0, h: 0, r: 0, variant: 'button',
				frame: 0, mode: '', lastKey: '',
				halo: { opacity: 0 }
			};
			if(ubuttons_metal_clock.io) ubuttons_metal_clock.io.observe(_b);
			ubuttons_metal_draw(ubuttons_metal_list[_key], ubuttons_metal_clock.time, performance.now());
			_added++;
		}
		if(_added) ubuttons_metal_start();
		return _added;
	}

	// medir tamanho, raio e variante; refaz a mascara quando muda
	function ubuttons_metal_measure(_inst){
		var _b = _inst.dom;
		var _w = _b.offsetWidth, _h = _b.offsetHeight;
		if(!_w || !_h) return false;
		var _r = Math.min(parseFloat(getComputedStyle(_b).borderTopLeftRadius) || 0, _w / 2, _h / 2);
		if(_w == _inst.w && _h == _inst.h && _r == _inst.r) return true;
		_inst.w = _w; _inst.h = _h; _inst.r = _r;
		_inst.variant = Math.abs(_w - _h) < 1 ? 'circle' : 'button';
		_b.setAttribute('data-variant', _inst.variant);
		var _mask = ubuttons_metal_mask(_w, _h, _r, ubuttons_metal_const.ring[_inst.variant]);
		_inst.ringEl.style.webkitMaskImage = _mask;
		_inst.ringEl.style.maskImage = _mask;
		_inst.lastKey = '';
		return true;
	}

	// desenhar um quadro de uma instancia
	function ubuttons_metal_draw(_inst, _clock, _ms){
		if(!_inst.visible) return;
		if(_inst.frame++ % 15 === 0 || !_inst.w){
			if(!ubuttons_metal_measure(_inst)) return;
			var _mode = _inst.theme == 'auto' ? ubuttons_metal_theme(_inst.dom) : _inst.theme;
			if(_mode != 'light') _mode = 'dark';
			if(_inst.mode != _mode){ _inst.mode = _mode; _inst.dom.setAttribute('data-mode', _mode); }
		}
		if(!_inst.w) return;

		// movimento reduzido: congela o metal no primeiro quadro
		var _t = ubuttons_metal_clock.still ? 0 : _clock;
		var _tone = ubuttons_metal_mode(_inst.preset, _inst.mode);
		var _scale = ubuttons_metal_const.scale[_inst.variant];
		var _samples = ubuttons_metal_samples_at(_inst.preset, _inst.mode, _t, _inst.w, _inst.h, _inst.r, _scale);
		var _key = _inst.preset + ':' + _inst.mode + ':' + _t + ':' + _inst.w + ':' + _inst.h + ':' + _inst.r;
		if(_key != _inst.lastKey){
			_inst.lastKey = _key;
			_inst.ringEl.style.backgroundImage = ubuttons_metal_gradient(_samples);
			_inst.dom.style.setProperty('--ubm-alpha', String(_inst.strength * _tone.opacity));
		}
		if(_inst.glow){
			if(!ubuttons_metal_clock.still || _inst.halo.index == null) ubuttons_metal_halo_step(_inst.halo, _samples, _ms);
			ubuttons_metal_halo_place(_inst, _samples, _inst.halo.opacity * _inst.strength);
		}
	}


// ---------------------------------------------------------------- relogio unico

	function ubuttons_metal_tick(_now){
		var _clk = ubuttons_metal_clock;
		_clk.raf = requestAnimationFrame(ubuttons_metal_tick);
		if(_now - _clk.last < 1000 / ubuttons_metal_const.fps - 1) return;
		_clk.last = _now;
		_clk.time = (_now - _clk.started) / 1000;
		_clk.fields = {};
		_clk.rings = {};
		if(!ubuttons_metal_prune()){ ubuttons_metal_stop(); return; }
		for(var _k in ubuttons_metal_list) ubuttons_metal_draw(ubuttons_metal_list[_k], _clk.time, _now);
	}

	// desalocar botoes removidos do DOM (destroy/reload); retorna quantos restam
	function ubuttons_metal_prune(){
		var _alive = 0;
		for(var _k in ubuttons_metal_list){
			var _inst = ubuttons_metal_list[_k];
			if(!_inst.dom.isConnected){
				if(ubuttons_metal_clock.io) ubuttons_metal_clock.io.unobserve(_inst.dom);
				delete ubuttons_metal_list[_k];
				continue;
			}
			_alive++;
		}
		return _alive;
	}

	function ubuttons_metal_start(){
		var _clk = ubuttons_metal_clock;
		if(_clk.raf || typeof requestAnimationFrame == 'undefined') return;
		if(!_clk.started) _clk.started = performance.now();
		_clk.still = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
		if(!_clk.io && typeof IntersectionObserver != 'undefined'){
			_clk.io = new IntersectionObserver(function(_entries){
				for(var _i = 0; _i < _entries.length; _i++){
					var _inst = ubuttons_metal_list[_entries[_i].target.getAttribute('data-ubm')];
					if(_inst) _inst.visible = _entries[_i].isIntersecting;
				}
			});
			for(var _k in ubuttons_metal_list) _clk.io.observe(ubuttons_metal_list[_k].dom);
		}
		_clk.raf = requestAnimationFrame(ubuttons_metal_tick);
	}

	function ubuttons_metal_stop(){
		var _clk = ubuttons_metal_clock;
		if(_clk.raf) cancelAnimationFrame(_clk.raf);
		_clk.raf = 0;
	}

