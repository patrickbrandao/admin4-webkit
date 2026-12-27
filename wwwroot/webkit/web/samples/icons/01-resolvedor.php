<?php
	// @title: Resolvedor de ícones
	// @description: stdlib.icon_class() transforma um nome ("add", "sm:add", "lu:save", "sm-add", alias "plus") numa classe CSS criada sob demanda.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// nome pedido => classe gerada + arquivo resolvido
	var _names = [
		'add', 'sm:add', 'sm-add', 'plus', 'folder', 'ipv4', 'gif-wait-gray',
		'lu:save', 'lu:house', 'lu:settings', 'lu:trash-2', 'lu:wifi',
		'bi:add', 'alert bg-blink'
	];
	var _html = '<table class="icons_sample_table">';
	_html += '<tr><th>nome</th><th>ícone</th><th>classe</th><th>arquivo</th></tr>';
	for(var _i = 0; _i < _names.length; _i++){
		var _cls = stdlib.icon_class(_names[_i]);
		_html += '<tr>';
		_html += '<td><code>' + _names[_i] + '</code></td>';
		_html += '<td><span class="icons_sample_icon' + (_names[_i].substr(0, 3)=='bi:' ? ' icons_sample_big' : '') + ' ' + _cls + '"></span></td>';
		_html += '<td><code>' + _cls + '</code></td>';
		_html += '<td><code>' + stdlib.icon_url(_names[_i]) + '</code></td>';
		_html += '</tr>';
	}
	_html += '</table>';

	// mascara: o SVG assume a cor do texto (color)
	_html += '<p>Máscara (Lucide na cor do texto): ';
	var _colors = ['#c0392b', '#2980b9', '#27ae60', '#8e44ad'];
	for(var _c = 0; _c < _colors.length; _c++){
		_html += '<span class="icons_sample_icon ' + stdlib.icon_class('lu:heart', '', true) + '" style="color:' + _colors[_c] + '"></span> ';
	}
	_html += '</p>';

	stdlib.set_html('icons_sample_out', _html);

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->
<style>
	.icons_sample_table { border-collapse: collapse; }
	.icons_sample_table th, .icons_sample_table td { padding: 3px 10px; border-bottom: 1px solid #ddd; text-align: left; }
	.icons_sample_icon { display: inline-block; width: 16px; height: 16px; background-repeat: no-repeat; vertical-align: middle; }
	.icons_sample_big { width: 64px; height: 64px; }
</style>
<div class="demo-card demo-fit demo-scroll" id="icons_sample_out"></div>
<!-- //@html-end -->
