<?php
	// @title: Cartões atualizados no lugar
	// @description: Cada interface vira um cartão criado com stdlib.addchild() na primeira vez que aparece; depois só o ícone e as etiquetas de velocidade, duplex, VLAN e falta de cabo mudam. A interface Câmeras perde e recupera o cabo a cada 8 segundos.
	// @stage: 600
	// Tela de origem: admin4-network, jrpc/netconfig.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// velocidade -> texto e cor da etiqueta
	var _speeds = { 10: ['10 Mb', '#e00'], 100: ['Fast', '#060'], 1000: ['Giga', '#090'], 10000: ['10 Ge', '#55b'] };
	var _tag = function(_label, _color){ return '<span class="nic-tag" style="background-color:'+_color+';">'+_label+'</span>'; };

	// criar os cartoes que faltam e atualizar os existentes
	var _known = {};
	var _update = function(_list){
		for(var _dev in _list){
			var _nic = _list[_dev];
			var _id = 'nic_'+_dev.replace('.', '_');
			if(!stdlib.getdom(_id)){
				_known[_id] = 1;
				stdlib.addchild('nics_items', _id, {
					tagclass: 'nic-card',
					html: '<div class="nic-side"><div id="'+_id+'_icon" class="nic-icon"></div><div id="'+_id+'_tags"></div></div><div id="'+_id+'_text" class="nic-text"></div>',
					onclick: (function(_obj){ return function(){ udialog({ clear: true, type: 'info', title: _obj.name, text: _obj.dev+' - '+_obj.model }); }; })(_nic)
				});
			}

			var _icon = 'network_ethernet';
			var _tags = '';
			if(!_nic.status){
				_icon = 'network_ethernet_off';
				_tags = _tag('OFF', '#000');
			}else if(!_nic.link){
				_icon = 'network_ethernet_carrier';
				_tags = _tag('Cabo', '#e00');
			}else{
				_tags = _tag(_speeds[_nic.speed][0], _speeds[_nic.speed][1]);
				_tags += (_nic.duplex=='full' ? _tag('Full', '#0a8') : _tag('Half', '#e00'));
			}
			if(_nic.vlan) _tags += _tag('VLAN', '#08d')+_tag(_nic.vlan, '#009');

			stdlib.getdom(_id+'_icon').style.backgroundImage = 'url(/web/assets/icons/'+_icon+'.png)';
			stdlib.set_html(_id+'_tags', _tags);
			stdlib.set_html(_id+'_text', '<b>'+_nic.name+'</b><br>'+_nic.dev+'<br>'+_nic.model+'<br>'+_nic.mac);
		}
		// remover o que deixou de existir
		for(var _k in _known){
			var _found = false;
			for(var _d in _list) if('nic_'+_d.replace('.', '_')==_k) _found = true;
			if(!_found){ stdlib.domdelete(_k); delete _known[_k]; }
		}
	};

	wide('nics', {
		title: 'Interfaces de rede', icon: 'network-ethernet',
		width: 760, min_width: 300, height: 400, min_height: 220,
		html: stdlib.cut_html('nics_html'),
		onload: function(){
			jstab('nics_tab', {
				style: 'win7',
				tabs: {
					nics: {
						label: 'Interfaces', icon: 'network-ethernet',
						html: '<div class="jtable_frame" id="nics_items" style="top:0px;"></div>',
						onload: function(){
							uajax('nics_engine', {
								anchor: 'nics_items', datatype: 'json',
								url: '/web/samples/uimonitor/json-uimonitor.php', data: { console: 'nics' },
								interval: 2,
								onreply: function(_nid, _json){ _update(_json); }
							});
						}
					}
				}
			});
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<style>
	.nic-card { float: left; width: 214px; height: 130px; margin: 10px 0px 0px 10px; padding: 10px 4px; border: 1px solid #ccc; border-radius: 6px; cursor: pointer; background-color: #fafafa; }
	.nic-card:hover { background-color: #fff; border-color: #888; }
	.nic-side { float: left; width: 52px; text-align: center; }
	.nic-icon { height: 48px; background: no-repeat 50% 0px; }
	.nic-text { margin-left: 58px; font-size: 10px; line-height: 17px; }
	.nic-tag { display: block; width: 38px; margin: 3px auto 0px auto; border-radius: 6px; font-size: 9px; line-height: 14px; color: #fff; }
</style>
<div id="nics_html">
	<div style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"><div id="nics_tab"></div></div>
</div>

<!-- //@html-end -->
