<?php
	// @title: Propriedades com pré-visualização
	// @description: Cada slider e cada cor alteram o quadro ao fundo enquanto são ajustados. O campo de cor abre a paleta do jsmenu (type color), aceita o código digitado e mostra a própria cor no fundo da caixa.
	// @stage: 620
	// Tela de origem: admin4-beeping, jrpc/dashboard_properties.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _props = { bg_color: '#e4ecf4', bg_alpha: 100, grid_show: 1, grid_color: '#8899aa', grid_alpha: 40, grid_space: 24, grid_weight: 1 };
	var _hex = '^(#[0-9A-Fa-f]{3}|#[0-9A-Fa-f]{6})$';

	// '#abc' ou '#aabbcc' + porcentagem -> rgba()
	var _rgba = function(_color, _alpha){
		var _c = _color.replace('#', '');
		if(_c.length==3) _c = _c.charAt(0)+_c.charAt(0)+_c.charAt(1)+_c.charAt(1)+_c.charAt(2)+_c.charAt(2);
		return 'rgba('+parseInt(_c.substr(0, 2), 16)+','+parseInt(_c.substr(2, 2), 16)+','+parseInt(_c.substr(4, 2), 16)+','+(_alpha / 100)+')';
	};

	// aplicar no quadro as propriedades alteradas
	var _apply = function(_changes){
		for(var _k in _changes) if('undefined'!=typeof(_props[_k])) _props[_k] = _changes[_k];
		var _board = stdlib.getdom('board');
		var _line = _rgba(_props.grid_color, _props.grid_alpha)+' '+_props.grid_weight+'px, transparent '+_props.grid_weight+'px';
		_board.style.backgroundColor = _rgba(_props.bg_color, _props.bg_alpha);
		_board.style.backgroundImage = stdlib.toint(_props.grid_show) ? 'linear-gradient('+_line+'), linear-gradient(90deg, '+_line+')' : 'none';
		_board.style.backgroundSize = _props.grid_space+'px '+_props.grid_space+'px';
	};

	// campo de texto com paleta de cores
	var _color_field = function(_name){
		var _box = 'props_form_'+_name+'_input';
		var _set = function(_color){
			if(!stdlib.eregi(_hex, _color)) return;
			var _change = {};
			_change[_name] = _color;
			stdlib.style(_box, { bgcolor: _color });
			_apply(_change);
		};
		return {
			type: 'text', width: 80, validation: { optional: true, regex: _hex },
			onclick: function(){
				jsmenu('props_color', {
					style: 'win7', type: 'color', module: 'color',
					position: _box, align: 'left', valign: 'bottom',
					onclick: function(_nid, _color){
						uform_set('props_form', _name, _color);
						_set(_color);
					}
				});
			},
			onkeyup: function(_nid, _color){ _set(_color); },
			onchange: function(_nid, _color){ _set(_color); }
		};
	};
	// slider que aplica o valor durante o arraste
	var _slider_field = function(_name, _min, _max, _unit){
		return {
			type: 'slider', width: 220, min: _min, max: _max, interval: 1, postext: _unit,
			onslider: function(_nid, _value){ var _change = {}; _change[_name] = _value; _apply(_change); }
		};
	};

	_apply({});

	wide('props', {
		title: 'Propriedades do painel - Central', icon: 'control_on',
		width: 480, height: 280, x: 60, y: 60,
		resizable: false, scroll: false,
		html: stdlib.cut_html('props_html'),
		onload: function(){
			jstab('props_tab', {
				style: 'win7',
				tabs: {
					screen: { label: 'Fundo', icon: 'layers-arrange-back', scroll: false, html: stdlib.cut_html('props_tab_screen') },
					grid: { label: 'Grade', icon: 'layer-transparent', scroll: false, html: stdlib.cut_html('props_tab_grid') }
				}
			});
			uform('props_form', {
				style: 'win7',
				values: stdlib.objcopy(_props),
				fields: {
					bg_color: _color_field('bg_color'),
					bg_alpha: _slider_field('bg_alpha', 0, 100, '%'),
					grid_show: { type: 'checkbox', label: 'Mostrar a grade' },
					grid_color: _color_field('grid_color'),
					grid_alpha: _slider_field('grid_alpha', 0, 100, '%'),
					grid_space: _slider_field('grid_space', 4, 120, 'px'),
					grid_weight: _slider_field('grid_weight', 1, 10, 'px'),
					_s: { domid: 'props_submit', type: 'submit', label: 'Salvar', icon: 'save', style: 'jadm' }
				},
				onchange: function(_nid, _values){ _apply({ grid_show: _values.grid_show }); },
				onsubmit: function(){ wide_close('props'); return false; }
			});
			stdlib.style('props_form_bg_color_input', { bgcolor: _props.bg_color });
			stdlib.style('props_form_grid_color_input', { bgcolor: _props.grid_color });
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<!-- quadro alterado pelas propriedades -->
<div id="board" style="height:560px;border:1px solid #cbd3dc;border-radius:6px;"></div>

<div id="props_html">
	<div style="position:absolute;top:0px;left:0px;right:0px;bottom:34px;"><div id="props_tab"></div></div>
	<div style="position:absolute;bottom:0px;height:30px;left:0px;right:0px;"><div id="props_submit" style="float:right;"></div></div>

	<div id="props_tab_screen">
		<table width="100%" cellpadding="6">
			<tr><td width="36%" height="4"></td><td></td></tr>
			<tr><td align="right">Cor:</td><td><div id="props_form_bg_color"></div></td></tr>
			<tr height="36"><td align="right">Opacidade:</td><td><div id="props_form_bg_alpha"></div></td></tr>
		</table>
	</div>
	<div id="props_tab_grid">
		<table width="100%" cellpadding="6">
			<tr><td width="36%"></td><td><div id="props_form_grid_show"></div></td></tr>
			<tr><td align="right">Cor:</td><td><div id="props_form_grid_color"></div></td></tr>
			<tr height="36"><td align="right">Opacidade:</td><td><div id="props_form_grid_alpha"></div></td></tr>
			<tr height="36"><td align="right">Espaçamento:</td><td><div id="props_form_grid_space"></div></td></tr>
			<tr height="36"><td align="right">Espessura:</td><td><div id="props_form_grid_weight"></div></td></tr>
		</table>
	</div>
</div>

<!-- //@html-end -->
