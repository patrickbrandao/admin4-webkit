<?php
	// @title: Busca que dispara sozinha
	// @description: A pesquisa sai 0,8 segundo depois da última tecla ou na troca de qualquer seletor. País, estado e cidade são encadeados: cada escolha recarrega o menu do campo seguinte com uform_reload_field(). O título da guia mostra o total encontrado.
	// @stage: 620
	// @layout: full
	// Tela de origem: admin4-entities, jrpc/clients_find.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _url = '/web/samples/uiclientes/json-uiclientes.php';
	var _any = { p0: { label: 'Todos', value: 0, icon: 'globe-green' } };
	var _timer = false;

	// pesquisar depois de uma pausa: a tecla seguinte cancela a espera
	var _search = function(_delay){
		if(_timer) clearTimeout(_timer);
		_timer = setTimeout(function(){
			var _v = uform_get('find_form');
			jtable_reload('find_list', { loadmethod: 'json', edata: { name: _v.name, country: _v.country, state: _v.state, city: _v.city, limit: _v.limit } });
		}, _delay);
	};
	// carregar o menu de um seletor que depende de outro
	var _places = function(_field, _parent){
		uajax('find_places_'+_field, {
			datatype: 'json', url: _url, data: { console: 'places', type: _field, parent: _parent },
			onreply: function(_nid, _menu){
				uform_reload_field('find_form', _field, { menu: _menu, value: 0 });
				_search(50);
			}
		});
	};

	jtabopt.top = 6;
	jtab('find', {
		label: 'Localizar cliente', icon: 'find',
		html: stdlib.cut_html('find_html'),
		onload: function(){
			uform('find_form', {
				style: 'win7',
				values: { name: '', country: 0, state: 0, city: 0, limit: 20 },
				fields: {
					name: { type: 'text', icon: 'magnifier', width: 260, validation: { optional: true }, onkeyup: function(){ _search(800); } },
					country: {
						type: 'select', width: 150, autoselect: true,
						menu: { p0: _any.p0, p1: { label: 'Brasil', icon: 'flag_br', value: 1 }, p2: { label: 'Portugal', icon: 'flag_pt', value: 2 } },
						onchange: function(){
							uform_reload_field('find_form', 'city', { menu: _any, value: 0 });
							_places('state', uform_get('find_form').country);
						}
					},
					state: { type: 'select', width: 170, autoselect: true, menu: _any, onchange: function(){ _places('city', uform_get('find_form').state); } },
					city: { type: 'select', width: 170, autoselect: true, menu: _any, onchange: function(){ _search(50); } },
					limit: {
						type: 'radio', layout: 'horizontal',
						menu: { a: { label: '10', value: 10, width: 60 }, b: { label: '20', value: 20, width: 60 }, c: { label: '100', value: 100, width: 60 } },
						onchange: function(){ _search(50); }
					}
				},
				onsubmit: function(){ _search(0); return false; }
			});
			jtable('find_list', {
				style: 'win7', show_selector: false, selmode: 1, index: 'id', orderby: 'name',
				loadmethod: 'list', list: {}, url: _url, data: { console: 'find' }, interval: 0,
				empty_msg: 'Nenhum cliente encontrado',
				onfill: function(_nid){ jtab_title('find', 'Localizar cliente ('+stdlib.objcount(jtable_obj(_nid).list)+')'); },
				cols: {
					id: { label: 'Código', icon: 'asterisk', width: 80, align: 'right' },
					name: { label: 'Nome', icon: 'user-white', width: 260 },
					city: { label: 'Cidade', icon: 'map-pin', width: 160 },
					phone: { label: 'Telefone', icon: 'mobile', width: 150 },
					email: { label: 'E-mail', icon: 'mail' }
				}
			});
			_search(0);
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="find_html">
	<table cellpadding="4" style="position:absolute;top:2px;left:6px;">
		<tr>
			<td align="right">Nome:</td><td><div id="find_form_name"></div></td>
			<td align="right" width="70">País:</td><td><div id="find_form_country"></div></td>
			<td align="right" width="70">Estado:</td><td><div id="find_form_state"></div></td>
			<td align="right" width="70">Cidade:</td><td><div id="find_form_city"></div></td>
		</tr>
		<tr><td align="right">Limite:</td><td colspan="7"><div id="find_form_limit"></div></td></tr>
	</table>
	<div class="jtable_frame" style="top:72px;"><div id="find_list"></div></div>
</div>

<!-- //@html-end -->
