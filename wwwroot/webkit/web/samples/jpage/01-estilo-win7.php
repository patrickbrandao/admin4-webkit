<?php
	// @title: Estilo win7
	// @description: Paginador no estilo win7, o único do componente, controlando uma lista de registros.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// 57 registros, 10 por pagina
	var _total = 57;
	var _limit = 10;

	var _show = function(_page){
		var _html = '';
		var _last = Math.min(_total, _page * _limit);
		for(var _i = (_page-1) * _limit + 1; _i <= _last; _i++) _html += '<li>Registro ' + _i + '</li>';
		stdlib.set_html('pag_list', _html);
	};

	jpage('pag_nav', {
		style: 'win7',
		total: _total,
		limit: _limit,
		pages: Math.ceil(_total / _limit),
		page: 1,
		// retornar false aqui impede a troca de pagina
		onclick: function(_nid, _to, _from){ _show(_to); }
	});
	_show(1);

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card" style="max-width: 460px;">
	<ul id="pag_list" style="min-height: 200px; margin: 0 0 16px 0; padding: 0 0 0 20px; font-size: 13px; line-height: 20px;"></ul>
	<div id="pag_nav" style="display: flow-root;"></div>
</div>

<!-- //@html-end -->
