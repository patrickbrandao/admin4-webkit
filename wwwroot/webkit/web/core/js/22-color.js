/*

	funcoes para manipular cores

*/
palette = {

	// Converter cor RBG ou RRBBGG e retorna sintaxe RGBA
	// _color pode ser: RGB (#000000 ou #000), RGBA hexadecimal #000000aa
	// _alpha: se nao for formato contendo alpha, informa o alpha de 0 a 100 (opacidade)
	get_rgba: function(_color, _alpha_change){
		var _input = _color;
		var _red, _green, _blue;
		var _alpha = 100;
		var _alpha_pc = 100;
		var _rgba;
		var _typefound = 0;

		// Garantir como string
		_color += "";

		// Converter em minusculas
		_color.toLowerCase();

		// Ignorar # inicial
		if(_color[0]=='#') _color = _color.substr(1);

		// Modo RGB, exemplo: rgb
		if(_color.substr(0,4)=='rgb('){
			var _tmp = _color.substr(4); // pegar
			_tmp = _tmp.replaceAll(')', '');
			_tmp = _tmp.replaceAll(';', '');
			var _parts = _tmp.split(',');
			//stdlib.logit("COLOR ("+_color+") == "+stdlib.debugobj(_parts));
			_red = 255; _green = 255; _blue = 255;
			if( 'undefined' != typeof(_parts[0]) ) _red   = parseInt(_parts[0]);
			if( 'undefined' != typeof(_parts[1]) ) _green = parseInt(_parts[1]);
			if( 'undefined' != typeof(_parts[2]) ) _blue  = parseInt(_parts[2]);
			_typefound = 1;
		}

		// Modo RGBA
		if(_color.substr(0,5)=='rgba('){
			var _tmp = _color.substr(5); // pegar
			_tmp = _tmp.replaceAll(')', '');
			_tmp = _tmp.replaceAll(';', '');
			var _parts = _tmp.split(',');
			_red = 255; _green = 255; _blue = 255;
			//stdlib.logit("COLOR ("+_color+") == "+stdlib.debugobj(_parts));
			if( 'undefined' != typeof(_parts[0]) ) _red   = parseInt(_parts[0]);
			if( 'undefined' != typeof(_parts[1]) ) _green = parseInt(_parts[1]);
			if( 'undefined' != typeof(_parts[2]) ) _blue  = parseInt(_parts[2]);
			if( 'undefined' != typeof(_parts[3]) ) _alpha = parseFloat(_parts[3]);
			_alpha_pc = 100 * _alpha;
			_typefound = 2;
		}

		// Modo HEXA?
		if(!_typefound){

			var _len = _color.length;
			switch(_len){
				// RGB de 1 chr cada cor
				case 3:
					_red = _color.substr(0,1); _red+=_red;
					_green = _color.substr(1,1); _green+=_green;
					_blue = _color.substr(2,1); _blue+=_blue;
					break;
				// RGBA de 1 chr cada cor
				case 4:
					_red = _color.substr(0,1); _red+=_red;
					_green = _color.substr(1,1); _green+=_green;
					_blue = _color.substr(2,1); _blue+=_blue;
					_alpha = _color.substr(2,1); _alpha+=_alpha;
					// Converter alpha HEX para INT
					_alpha = parseInt(_alpha, 16);
					// Obter proporcao entre 255 e 100%
					_alpha_pc = (100 * _alpha) / 255;
					break;

				// RGB de 1 byte (hexa xx) cada cor
				case 6:
					_red = _color.substr(0,2);
					_green = _color.substr(2,2);
					_blue = _color.substr(4,2);
					break;
				
				// RGBA de 1 byte (hexa xx) cada cor
				case 8:
					_red = _color.substr(0,2);
					_green = _color.substr(2,2);
					_blue = _color.substr(4,2);
					_alpha = _color.substr(6,2);
					// Converter alpha HEX para INT
					_alpha = parseInt(_alpha, 16);
					// Obter proporcao entre 255 e 100%
					_alpha_pc = (100 * _alpha) / 255;
					break;

				// Formato alienigena, retornar cor de entrada
				default:
					return _input;
					break;
			}
			_typefound = 3;
		}

		// Fixar alpha pelo segundo argumento da funcao
		if('number'==typeof(_alpha_change)){
			//stdlib.logit("ALPHA FIX on _alpha_change="+_alpha_change);
			_alpha_pc = _alpha_change;
		}


		var _factor  = _alpha_pc ? (_alpha_pc / 100) : 0;
		var _opacity = parseFloat(_factor.toFixed(2));

		//stdlib.logit("- END _red=["+_red+"] _green=["+_green+"] _blue=["+_blue+"] _alpha_pc=["+_alpha_pc+"] _alpha_change=["+_alpha_change+"] _factor=["+_factor+"] _opacity=["+_opacity+"]");

		if(_typefound===3){
			// Cores em hexa
			_rgba = 'rgba('+parseInt(_red, 16)+','+parseInt(_green, 16)+','+parseInt(_blue, 16)+','+_opacity+')';
		}else{
			// Cores em decimal
			_rgba = 'rgba('+parseInt(_red)+','+parseInt(_green)+','+parseInt(_blue)+','+_opacity+')';
		}

		return _rgba;
	},

	// carrega dados da cor
	get: function(_color, _replace){
		// traduzir nome para cor
		_color = palette.translate(_color);
	
		// propriedades padroes
		var _obj = {
			rgba: '',				// sintaxe RGBA da cor
			rgb: '',				// sintaxe RGB da cor
			color: '#000000',		// cor web sem alpha
			fullcolor: '#000000', 	// cor web com alpha
			scolor: '#000',			// cor web curta (ou cor web normal 'color' quando nao possibilitar modo curto
			sfullcolor: '#0000',	// cor web curta com alpha
	
			ired: 0,				// vermelho
			hred: '00',
			igreen: 0,				// verde
			hgreen: '00',
			iblue: 0,				// azul
			hblue: '00',
	
			ialpha: 255,			// alpha
			halpha: 'ff',
			palpha: 100,			// porcentagem de alpha, 100=visivel, 0=invisivel
			falpha: 1				// pordentagem fracionada, de 0.1 (10%) a 1 (100%)
		
		};
		
		// interpretar _color
		_color = stdlib.str_replace('#', '', stdlib.trim(_color));
	
		var _len = stdlib.strlen(_color);
		switch(_len){
			case 6:
			case 8:
				// cor de 6 partes RR GG BB
				_obj.hred = _color.substr(0,2);
				_obj.hgreen = _color.substr(2,2);
				_obj.hblue = _color.substr(4,2);
				_obj.halpha = (_len==8?_color.substr(6,2):'00');
				break;
			case 3:
			case 4:
				// cor de 3 partes R G B
				_obj.hred = _color.substr(0,1); _obj.hred+=_obj.hred;
				_obj.hgreen = _color.substr(1,1); _obj.hgreen+=_obj.hgreen;
				_obj.hblue = _color.substr(2,1); _obj.hblue+=_obj.hblue;
				_obj.halpha = (_len==4?_color.substr(3,1):'0'); _obj.halpha+=_obj.halpha;
				break;
		}
		// IMPORTAR - converter HEX para inteiros
		_obj.ired = parseInt(_obj.hred, 16);
		_obj.igreen = parseInt(_obj.hgreen, 16);
		_obj.iblue = parseInt(_obj.hblue, 16);
		_obj.ialpha = parseInt(_obj.halpha, 16);
		_obj.palpha = ((100*_obj.ialpha)/255); _obj.palpha = _obj.palpha.toFixed(0);
		_obj.falpha = (_obj.palpha>0 ? (_obj.palpha / 100): 1); _obj.falpha = _obj.falpha.toFixed(2); if(_obj.falpha==1) _obj.falpha = 1;
	
		// sobrepor valores enviados no segundo parametros
		if('object'==typeof(_replace)){
			for(var _idx in _replace){
				var _v = _replace[_idx];
	
				// sincronizar variaveis paralelas
				switch(_idx){
					case 'ired':
						_v = stdlib.toint(_v);
						_obj.hred = _v.toString(16);
						if(stdlib.strlen(_obj.hred)==1) _obj.hred = '0'+_obj.hred;
						break;
					case 'igreen':
						_v = stdlib.toint(_v);
						_obj.hgreen = _v.toString(16);
						if(stdlib.strlen(_obj.hgreen)==1) _obj.hgreen = '0'+_obj.hgreen;
						break;
					case 'iblue':
						_v = stdlib.toint(_v);
						_obj.hblue = _v.toString(16);
						if(stdlib.strlen(_obj.hblue)==1) _obj.hblue = '0'+_obj.hblue;
						break;
					case 'ialpha':
						_v = stdlib.toint(_v);
						_obj.halpha = _v.toString(16);
						if(stdlib.strlen(_obj.hblue)==1) _obj.hblue = '0'+_obj.hblue;
	
						_obj.palpha = ((100*_v)/255);
						_obj.palpha = _obj.palpha.toFixed(0);
						
						_obj.falpha = (_obj.palpha>0 ? (_obj.palpha / 100): 1); _obj.falpha = _obj.falpha.toFixed(2);
						if(_obj.falpha==1) _obj.falpha = 1;
	
						break;
				}
				// exportar para valor oficial, enfim!
				_obj[_idx] = _v;
			}
		}
	
		// criar definicoes
		_obj.rgb  = 'rgb('+_obj.ired+','+_obj.igreen+','+_obj.iblue+')';
		_obj.rgba = 'rgba('+_obj.ired+','+_obj.igreen+','+_obj.iblue+','+_obj.falpha+')';
	
		_obj.color = '#'+_obj.hred+_obj.hgreen+_obj.hblue;
		_obj.scolor = _obj.color;
		_obj.fullcolor = _obj.color + _obj.halpha;
		_obj.sfullcolor = _obj.scolor  + (_obj.halpha.substr(0,1)==_obj.halpha.substr(1,1)?_obj.halpha.substr(0,1):'f');
	
		// cor curta
		if(_obj.hred.substr(0,1)==_obj.hred.substr(1,1) && _obj.hgreen.substr(0,1)==_obj.hgreen.substr(1,1) && _obj.hblue.substr(0,1)==_obj.hblue.substr(1,1)){
			_obj.scolor = '#'+_obj.hred.substr(0,1) + _obj.hgreen.substr(0,1) + _obj.hblue.substr(0,1);
			_obj.sfullcolor = '#'+_obj.hred.substr(0,1) + _obj.hgreen.substr(0,1) + _obj.hblue.substr(0,1) + _obj.halpha.substr(0,1);
		}
	
		//stdlib.debug("COLOR: "+_color+"["+_len+"]<br>"+stdlib.debugobj(_obj), true);
		return(_obj);
	},

	// Clarear ou escurecer uma cor, brilho passado entre -255 e 255,
	// negativo para escurecer, positivo para clarear
	brightness: function(_color, _light){
		var _ilight = {
			red: 0,
			green: 0,
			blue: 0	
		};
		if('object'==typeof(_light)){
			// copiar separadamente o diferencial de brilho
			var _t = 0;
			for(var _idx in _light){
				_ilight[_idx] = stdlib.toint(_light[_idx]);
				if(_ilight[_idx]!=0) _t++;
			}
			if(!_t) return(_color);
		}else{
			_light = stdlib.toint(_light);
			if(_light==0) return(_color);
			for(var _idx in _ilight) _ilight[_idx] = _light;
		}
		
		// carregar cor
		var _l = stdlib.strlen(_color);
		var _c;
		if('object'==typeof(_color)){
			// copiar objeto para remover referencia de memoria
			_c = stdlib.objcopy(_color);
		}else{
			// cor enviada no formato texto normal
			_c = palette.get(_color);
		}
		//stdlib.debug("C {"+stdlib.debugobj(_c)+"}", true);
		
		// incrementar/decrementar brilho
		var _ired = _c.ired + _ilight.red;
		var _igreen = _c.igreen + _ilight.green;
		var _iblue = _c.iblue + _ilight.blue;
		
		// minimos
		if(_ired<0) _ired = 0;
		if(_igreen<0) _igreen = 0;
		if(_iblue<0) _iblue = 0;
		// maximos
		if(_ired>255) _ired = 255;
		if(_igreen>255) _igreen = 255;
		if(_iblue>255) _iblue = 255;
	
		// reconstruir
		var _new = palette.get(_c.fullcolor, {ired: _ired, igreen: _igreen, iblue: _iblue});
	
		//stdlib.debug("NEW {"+stdlib.debugobj(_new)+"}", true);
		
		// retornar no mesmo formato
		if('object'==typeof(_color)) return(_new);
		switch(_l){
			case 4: // #rgb
				return(_new.scolor);
				break;
			case 5: // #rgba
				return(_new.sfullcolor);
				break;
			case 7: // #rrggbb
				return(_new.color);
				break;
			case 9: // #rrggbbaa
				return(_new.fullcolor);
				break;
			default: // retornar sintaxe rgba
				return(_new.rgba);
				break;
		}
	},
	
	// criar definicao CSS de gradient
	gradient: function(_config){
		var _df = {};
		/*
			tipos de gradiente
				horizontal: cores indo de cima para baixo de forma que formem linhas horizontais
				vertical: cores indo da esquerda para direita de forma que formem linhas verticais
		*/
		_df.type = 'horizontal';
		
		/*
			cores, requer no minimo 2
		*/
		_df.colors = {
			1: 'blue',
			2: 'red'
		};
		// copiar config
		var _new = _df;
		if('object'==typeof(_config)) for(var _idx in _config) _new[_idx] = _config[_idx];
		// reajustar tipos ao original
		for(var _idx in _new){
			var _tofa = typeof(_new[_idx]);
			var _tofb = typeof(_df[_idx]);
			if(_tofa!=_tofb) _new[_idx] = _df[_idx];
		}
		switch(_new.type){
			case 'horizontal':
			case 'vertical':
				break;
			default:
				_new.type = 'horizontal';
		}
		// contagem de cores
		if(stdlib.objcount(_new.colors)<2) _new.colors = _df.colors;
		// ordenar cores
		var _colors = {};
		var _first_color = '';
		var _c = 0;
		for(var _idx in _new.colors){
			var _color = palette.get(_new.colors[_idx]);
			_colors[_c] = _color.rgba;
			if(_first_color=='') _first_color = _color.color;
			_c++;
		}
		//stdlib.debug("GRADIENT: "+stdlib.debugobj(_new)+" COLORS="+stdlib.debugobj(_colors), true);
	
		var _css;
	
		// Old browsers
		_css = 'background: '+_first_color+';';
	
		// W3C
		_css+= 'background: linear-gradient(top, '+_colors[0]+' 0%,'+_colors[1]+' 100%);';
	
	
		// FF3.6+
		_css+= 'background: -moz-linear-gradient(top, '+_colors[0]+' 0%, '+_colors[1]+' 100%);';
	
	
	
		// Chrome,Safari4+
		_css+= 'background: -webkit-gradient(linear, left top, left bottom, color-stop(0%,'+_colors[0]+'), color-stop(100%,'+_colors[1]+'));';
	
		// Chrome10+,Safari5.1+
		_css+= 'background: -webkit-linear-gradient(top, '+_colors[0]+' 0%,'+_colors[1]+' 100%);';
	
		// Opera11.10+
		_css+= 'background: -o-linear-gradient(top, '+_colors[0]+' 0%,'+_colors[1]+' 100%);';
	
	
		// IE10+
		_css+= 'background: -ms-linear-gradient(top, '+_colors[0]+' 0%,'+_colors[1]+' 100%);';
	
		// IE6-9
		_css+= "filter: progid:DXImageTransform.Microsoft.gradient( startColorstr='"+_colors[0]+"', endColorstr='"+_colors[0]+"',GradientType=0 );";
	
		// construir definicao de background-image
		return(_css);
	
	},
	
	// traduzir nome da cor para cor RGB
	translate: function(_color){
		var _c = stdlib.strtolower(_color);
		switch(_c){
			case 'blue': return('#00f'); break;
			case 'red': return('#f00'); break;
			case 'green': return('#0f0'); break;
			case 'snow': return('#FFFAFA');
			case 'whitesmoke': return('#F5F5F5');
			case 'linen': return('#FAF0E6');
			case 'white': return('#FFFFFF');
			case 'black': return('#000000');
			case 'gray': return('#BEBEBE');
			case 'lightgray': return('#D3D3D3');
			case 'skyblue': return('#87CEEB');
			case 'cyan': return('#00FFFF');
			case 'lightcyan': return('#E0FFFF');
			case 'aquamarine': return('#7FFFD4');
			case 'darkgreen': return('#006400');
			case 'seagreen': return('#2E8B57');
			case 'yellowgreen': return('#9ACD32');
			case 'yellow': return('#FFFF00');
			case 'gold': return('#FFD700');
			case 'sienna': return('#A0522D');
			case 'peru': return('#CD853F');
			case 'beige': return('#F5F5DC');
			case 'wheat': return('#F5DEB3');
			case 'tan': return('#D2B48C');
			case 'chocolate': return('#D2691E');
			case 'brown': return('#A52A2A');
			case 'salmon': return('#FA8072');
			case 'orange': return('#FFA500');
			case 'darkorange': return('#FF8C00');
			case 'coral': return('#FF7F50');
			case 'tomato': return('#FF6347');
			case 'hotpink': return('#FF69B4');
			case 'pink': return('#FFC0CB');
			case 'maroon': return('#B03060');
			case 'violetred': return('#D02090');
			case 'magenta': return('#FF00FF');
			case 'violet': return('#EE82EE');
			case 'plum': return('#DDA0DD');
			case 'darkgray': return('#A9A9A9');
			case 'darkblue': return('#00008B');
			case 'darkcyan': return('#008B8B');
			case 'darkmagenta': return('#8B008B');
			case 'darkred': return('#8B0000');
			case 'lightgreen': return('#90EE90');
	
	
		}
		return(_color);
	},


	// Cadastro de paletas
	palettes: function(){
		// Lilas-Azul-AzulClaro-Verde-Amarelo-Laranja-Vermelho (NagVis)
		var _palette_00 = {
			 0: '#8c00ff', 1: '#9c10ff', 2: '#ac20ff',
			 3: '#2020ff', 4: '#4040ff', 5: '#6060ff',
			 6: '#00c0ff', 7: '#10d0ff', 8: '#20e0ff',
			 9: '#00d000', 10: '#00e000', 11: '#20f020',
			12: '#f0f000', 13: '#e0e010', 14: '#d0d020',
			15: '#ffc000', 16: '#ffb010', 17: '#ff7700',
			18: '#ff0000', 19: '#ff0000', 20: '#101010',
			21: '#eeeeee'
		};
		// Verde-Palha-Laranja-Vermelho
		var _palette_01 = {
			 0: '#a3f4bb', 1: '#92e3aa', 2: '#8fcd9d',
			 3: '#7fbd8d', 4: '#b0c481', 5: '#b0c481',
			 6: '#c3b976', 7: '#beb371', 8: '#ffd74e',
			 9: '#fac139', 10: '#FC8600', 11: '#ff6130',
			12: '#f12700', 13: '#f12700', 14: '#bb1920',
			15: '#bb1920', 16: '#aa0000', 17: '#aa0000',
			18: '#830f25', 19: '#830f25', 20: '#101010',
			21: '#eeeeee'
		};
		// Verde-Azul-Amarelo-Vermelho-Preto
		var _palette_02 = {
			 0: '#a3f4bb', 1: '#92e3aa', 2: '#8fcd9d',
			 3: '#7fbd8d', 4: '#55E0DE', 5: '#55c0D7',
			 6: '#55ABE0', 7: '#54AAFE', 8: '#fffa00',
			 9: '#ffee00', 10: '#eedd00', 11: '#ddcc00',
			12: '#FC8600', 13: '#ff6130', 14: '#f12700',
			15: '#990000', 16: '#999999', 17: '#777777',
			18: '#555555', 19: '#333333', 20: '#101010',
			21: '#eeeeee'
		};
		// Verde-Palha-Vermelho-Lilas
		var _palette_03 = {
			 0: '#a3f4bb', 1: '#92e3aa', 2: '#8fcd9d',
			 3: '#b0c481', 4: '#c2b875', 5: '#ffc73e',
			 6: '#ff6130', 7: '#f12700', 8: '#bb1920',
			 9: '#aa0000', 10: '#830f25', 11: '#BB00BB',
			12: '#990099', 13: '#880088', 14: '#770077',
			15: '#660066', 16: '#550055', 17: '#440044',
			18: '#330033', 19: '#220022', 20: '#101010',
			21: '#eeeeee'
		};
		// VerdeClaro-VerdeEscuro
		var _palette_04 = {
			 0: '#D7F8A8', 1: '#CDF594', 2: '#B8F165',
			 3: '#A8EB46', 4: '#8DD622', 5: '#8DC241',
			 6: '#71A623', 7: '#63A10A', 8: '#5C9B00',
			 9: '#558A07', 10: '#548E00', 11: '#53840B',
			12: '#4F8500', 13: '#3A6200', 14: '#3E6900',
			15: '#396100', 16: '#385E00', 17: '#2B4800',
			18: '#274002', 19: '#1D3100', 20: '#101010',
			21: '#eeeeee'
		};
		// AmareloEscuro-Laranja-Vermelho-VermelhoEscuro
		var _palette_05 = {
			 0: '#ffed9f', 1: '#ffe178', 2: '#ffde6d',
			 3: '#ffdc69', 4: '#ffc954', 5: '#ffc651',
			 6: '#ffbc43', 7: '#ffb238', 8: '#ffad36',
			 9: '#ff9a2d', 10: '#FC8600', 11: '#ff6130',
			12: '#f32a03', 13: '#f12700', 14: '#bb1920',
			15: '#ba1720', 16: '#aa0000', 17: '#aa0000',
			18: '#830f25', 19: '#830f25', 20: '#101010',
			21: '#eeeeee'
		};
		// AzulClaro-Azul-AzulEscuro-Preto
		var _palette_06 = {
			 0: '#e6f5ff', 1: '#ccebff', 2: '#b3e0ff',
			 3: '#99d6ff', 4: '#80ccff', 5: '#66c2ff',
			 6: '#4db8ff', 7: '#33adff', 8: '#1aa3ff',
			 9: '#0099ff', 10: '#008ae6', 11: '#007acc',
			12: '#006bb3', 13: '#005c99', 14: '#004d80',
			15: '#003d66', 16: '#002e4d', 17: '#002e4d',
			18: '#001f33', 19: '#001f33', 20: '#101010',
			21: '#eeeeee'
		};
		// Azul-Verde-Amarelo-Vermelho
		var _palette_07 = {
			 0: '#54AAFE', 1: '#55ABE0', 2: '#55c0D7',
			 3: '#55E0DE', 4: '#8DD622', 5: '#8DC241',
			 6: '#71A623', 7: '#63A10A', 8: '#ffd74e',
			 9: '#fac139', 10: '#FC8600', 11: '#ff6130',
			12: '#f12700', 13: '#f12700', 14: '#bb1920',
			15: '#bb1920', 16: '#aa0000', 17: '#aa0000',
			18: '#830f25', 19: '#830f25', 20: '#101010',
			21: '#eeeeee'
		};
		// Azul-Verde-Palha-Amarelo-Vermelho
		var _palette_08 = {
			 0: '#0099dc', 1: '#0099dc', 2: '#64bc52',
			 3: '#64bc52', 4: '#a3d393', 5: '#a3d393',
			 6: '#c6e3bb', 7: '#c6e3bb', 8: '#efe3be',
			 9: '#efe3be', 10: '#ffd73e', 11: '#ffd73e',
			12: '#faa224', 13: '#faa224', 14: '#f05336',
			15: '#f05336', 16: '#ce472e', 17: '#ce472e',
			18: '#ac250c', 19: '#ac250c', 20: '#101010',
			21: '#eeeeee'
		};

		var _palettes = {
			0: _palette_00,
			1: _palette_01,
			2: _palette_02,
			3: _palette_03,
			4: _palette_04,
			5: _palette_05,
			6: _palette_06,
			7: _palette_07,
			8: _palette_08
		};
		return _palettes;
	},


	// Gestao de paletas de cores
	get_palette: function(_palette_id){
		var _palettes = palette.palettes();
		_palette_id = stdlib.toint(_palette_id);
		if('undefined'==typeof(_palettes[_palette_id])) _palette_id = 0;
		return _palettes[_palette_id];
	},


	// Criar HTML de amostragem da paleta
	palette_sample: function(_domid, _palette_id, _palette_colors){
		var _html = '';
		_palette_id = stdlib.toint(_palette_id);
		if('object'!=typeof(_palette_colors)) _palette_colors = palette.get_palette(_palette_id);
		_html += '<div class="palette">';
		for(var _idx in _palette_colors) _html += '<div class="palette_sample palette_'+_palette_id+'_'+_idx+'" style="background-color: '+_palette_colors[_idx]+'"></div>';
		_html += '</div>';
		if('string'==typeof(_domid) && _domid!='') stdlib.set_html(_domid, _html);
		return _html;
	}


};





