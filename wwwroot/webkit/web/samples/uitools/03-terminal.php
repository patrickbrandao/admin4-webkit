<?php
	// @title: Terminal
	// @description: Janela escura com a saída acumulada em cima e um campo de comando avulso (uform_input) embaixo. O Enter envia, a rolagem acompanha a última linha e clear limpa a tela. Os comandos são simulados: digite help para ver a lista.
	// @stage: 560
	// Tela de origem: admin4-tools-terminal, jrpc/terminal.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// acrescentar o comando e a resposta no fim da saida
	var _append = function(_cmd, _output){
		var _board = stdlib.getdom('term_board');
		if(!_board) return;
		var _item = document.createElement('div');
		_item.innerHTML = '<div class="term-cmd">'+stdlib.htmlentities(_cmd)+'</div><div>'+stdlib.htmlentities(_output)+'</div>';
		_board.appendChild(_item);
		_board.scrollTop = _board.scrollHeight;
	};
	var _send = function(_cmd){
		uajax('term_engine', {
			datatype: 'json', modified: false,
			url: '/web/samples/uitools/json-uitools.php', data: { console: 'terminal', cmd: _cmd },
			onreply: function(_nid, _json){
				_append(_json.cmd, _json.output);
				uform_input_set('term_cmd', '');
				uform_input_focus('term_cmd');
			}
		});
	};

	wide('term', {
		title: 'Terminal', icon: 'terminal',
		style: 'sblack',
		bstyle: 'background-color:#101316;',
		width: 760, min_width: 420, height: 400, min_height: 220,
		scroll: false,
		html: stdlib.cut_html('term_html'),
		onload: function(){
			uform_input('term_cmd', {
				type: 'text', style: 'xmim', width: 440, height: 24,
				validation: { optional: true },
				onenter: function(_nid, _text){
					_text = stdlib.trim(_text);
					if(_text=='') return;
					if(_text=='clear' || _text=='reset'){
						stdlib.set_html('term_board', '');
						uform_input_set('term_cmd', '');
						return;
					}
					_send(_text);
				}
			});
			_send('help');
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<style>
	#term_board { position: absolute; top: 0px; bottom: 40px; left: 0px; right: 0px; overflow: auto; padding: 8px; border-bottom: 1px dashed #666; color: #dff; white-space: pre-wrap; font: 12px/17px Menlo, Consolas, monospace; }
	#term_board .term-cmd { color: #ffe; border: 1px dotted #666; padding: 3px 6px; margin: 6px 0px 4px 0px; }
</style>
<div id="term_html">
	<div id="term_board"></div>
	<table style="position:absolute;bottom:4px;left:8px;"><tr><td style="color:#fff;" width="80">Comando:</td><td><div id="term_cmd"></div></td></tr></table>
</div>

<!-- //@html-end -->
