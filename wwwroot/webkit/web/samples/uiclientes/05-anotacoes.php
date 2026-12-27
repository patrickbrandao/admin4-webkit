<?php
	// @title: Anotações com inclusão rápida
	// @description: Um formulário de uma linha na própria barra inclui a anotação com Enter, e o tipo escolhido troca o ícone do campo. Na lista, o ícone do tipo aparece no lugar do seletor da linha (seltemplate). O duplo clique abre a edição, em que o tipo troca o ícone da guia.
	// @stage: 620
	// @layout: full
	// Telas de origem: admin4-entities, jrpc/client_open_notes.php e client_open_note_edit.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _icons = { 0: 'note', 1: 'good', 2: 'check-good', 3: 'bad', 4: 'exclamation' };
	var _names = { 0: 'Anotação', 1: 'Elogio', 2: 'Resolvido', 3: 'Reclamação', 4: 'Crítico' };
	var _next_id = 4;
	var _notes = {
		1: { id: 1, note: 'Prefere contato pela manhã', ctype: 0, level: 5, user: 'Ana', created: '20/12/2026 09:12' },
		2: { id: 2, note: 'Instalação concluída antes do prazo', ctype: 1, level: 5, user: 'Bruno', created: '21/12/2026 15:40' },
		3: { id: 3, note: 'Equipamento reinicia sozinho desde ontem', ctype: 4, level: 20, user: 'Carla', created: '23/12/2026 11:05' }
	};
	var _refresh = function(){ jtable_update('notes_list', _notes); };
	// menu dos tipos, com ou sem texto
	var _menu = function(_labels){
		var _list = {};
		for(var _k in _icons) _list['t'+_k] = _labels ? { label: _names[_k], icon: _icons[_k], value: stdlib.toint(_k) } : { label: '', icon: _icons[_k], value: stdlib.toint(_k), width: 44 };
		return _list;
	};

	// janela de edicao
	var _edit = function(_id){
		var _note = _notes[_id];
		if(!_note) return;
		wide('note_edit', {
			title: 'Editar anotação', icon: 'note-edit',
			width: 560, height: 350, resizable: false, scroll: false,
			html: '<div style="position:absolute;top:0px;left:0px;right:0px;bottom:28px;"><div id="note_tab"></div></div>'
				+'<div style="position:absolute;bottom:0px;right:0px;"><div id="note_submit"></div></div>',
			onload: function(){
				jstab('note_tab', {
					style: 'win7',
					tabs: {
						note: {
							label: 'Anotação', icon: _icons[_note.ctype], scroll: false,
							html: '<table cellpadding="4" style="margin:6px;">'
								+'<tr><td align="right" valign="top" width="70">Texto:</td><td><div id="note_form_note"></div></td></tr>'
								+'<tr><td align="right" valign="top">Tipo:</td><td><div id="note_form_ctype"></div></td></tr>'
								+'<tr height="36"><td align="right">Nível:</td><td><div id="note_form_level"></div></td></tr></table>'
						}
					}
				});
				uform('note_form', {
					style: 'win7',
					values: { note: _note.note, ctype: _note.ctype, level: _note.level },
					fields: {
						note: { type: 'textarea', width: 420, height: 70, resize: false, validation: { optional: false } },
						ctype: { type: 'radio', layout: 'vertical', menu: _menu(true) },
						level: { type: 'slider', style: 'redset', width: 220, min: 0, max: 25, interval: 1 },
						_s: { domid: 'note_submit', type: 'submit', label: 'Salvar', icon: 'save', style: 'win7' }
					},
					onchange: function(_nid, _values){ jstab_set_icon('note_tab', 'note', _icons[stdlib.toint(_values.ctype)]); },
					onsubmit: function(_nid, _values){
						_note.note = _values.note;
						_note.ctype = stdlib.toint(_values.ctype);
						_note.level = stdlib.toint(_values.level);
						_refresh();
						wide_close('note_edit');
						return false;
					}
				});
			}
		});
	};

	jtabopt.top = 6;
	jtab('notes', {
		label: 'Anotações', icon: 'note',
		html: stdlib.cut_html('notes_html'),
		onload: function(){
			var _selected = 0;
			ubuttons('notes_btns', {
				style: 'jadm',
				menu: {
					edit: { label: 'Editar', icon: 'note-edit', status: 'disabled', onclick: function(){ _edit(_selected); } },
					del: { label: 'Remover', icon: 'trash', status: 'disabled', onclick: function(){ delete _notes[_selected]; _refresh(); } }
				}
			});
			uform('notes_form', {
				style: 'win7', entersubmit: true,
				values: { note: '', ctype: 0 },
				fields: {
					note: { type: 'text', icon: 'note', width: 280, validation: { optional: true } },
					ctype: {
						type: 'radio', layout: 'horizontal', menu: _menu(false),
						onchange: function(){ uform_reload_field('notes_form', 'note', { icon: _icons[stdlib.toint(uform_get('notes_form').ctype)] }); }
					},
					_s: { domid: 'notes_submit', type: 'submit', label: 'Adicionar', icon: 'note-add', style: 'win7' }
				},
				onsubmit: function(_nid, _values){
					var _text = stdlib.trim(_values.note);
					if(_text!=''){
						_notes[_next_id] = { id: _next_id, note: _text, ctype: stdlib.toint(_values.ctype), level: 0, user: 'Você', created: 'agora' };
						_next_id++;
						_refresh();
						uform_set('notes_form', 'note', '');
					}
					return false;
				}
			});
			jtable('notes_list', {
				style: 'win7', show_selector: true, selmode: 1, index: 'id',
				loadmethod: 'list', list: _notes, empty_msg: 'Nenhuma anotação',
				cols: {
					id: { visible: false },
					note: { label: 'Anotação', icon: 'note' },
					user: { label: 'Autor', icon: 'user-white', width: 130 },
					created: { label: 'Data', icon: 'calendar', width: 140, align: 'center' }
				},
				celltemplate: { note: function(_nid, _row_id, _row){ return stdlib.htmlentities(_row.note); } },
				seltemplate: function(_nid, _row_id, _row){
					return { value: '<span class="jtable_icon '+stdlib.icon_class(_icons[_row.ctype], 'sm')+'" style="background-position:3px 0px;"></span>' };
				},
				onselect: function(_nid, _value, _count){
					_selected = (_count && _value) ? _value : 0;
					ubuttons_setstatus('notes_btns', 'edit', _selected ? true : false);
					ubuttons_setstatus('notes_btns', 'del', _selected ? true : false);
				},
				onrowdblclick: function(_nid, _row_id, _row){ _edit(_row.id); }
			});
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="notes_html">
	<div id="notes_btns" style="position:absolute;top:2px;left:4px;width:220px;"></div>
	<table cellpadding="2" style="position:absolute;top:0px;left:230px;">
		<tr><td>Inclusão rápida:</td><td><div id="notes_form_note"></div></td><td style="padding-left:14px;"><div id="notes_form_ctype"></div></td><td><div id="notes_submit"></div></td></tr>
	</table>
	<div class="jtable_frame" style="top:36px;"><div id="notes_list"></div></div>
</div>

<!-- //@html-end -->
