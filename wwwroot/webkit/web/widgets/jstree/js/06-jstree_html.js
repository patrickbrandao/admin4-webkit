/* partes HTML puro da arvore */


	/* html de loading */
	function jstree_html_loading(obj, loadmsg){

		if(typeof(loadmsg)=='undefined'||loadmsg=='') loadmsg = 'Loading...';

		var html = "";
		html += "<table class='jstree_table_loader' style='width: 100%; height: 100%;'>";
		html += "<tr>";
		html += "<td align='center' valign='middle'>";
		html += "<div class='jstree_icon_loader' style='padding-left: 22px;'>";
		html += loadmsg;
		html += "</div>";
		html += "</td>";
		html += "</tr>";
		html += "</table>";

		return(html);
	}
	
	/* construção da arvore */

// Outputs the tree to the page
	jstree_construtor.prototype.build = function(){
		var str = '';
		if(document.getElementById){
			if(this.config.use_cookies){
				this.selected_node = this.get_selected();
			}
			str += this.add_treenode(this.root);
		}else{
			str += 'Browser not supported.';
		}
		if(!this.selected_found) this.selected_node = false;
		this.completed = true;
		return('<div class="jstree_inside">'+str+'</div>');
	};

