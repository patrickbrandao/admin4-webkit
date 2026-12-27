/*

	gerenciamento de cores

*/

function glib_palette(_palette_number){
	var _db = {
		0: ["#0075c2","#1aaf5d","#f2c500","#f45b00","#8e0000","#0e948c","#8cbb2c","#f3de00","#c02d00","#5b0101"],
		1: ["#444444","#666666","#888888","#aaaaaa","#cccccc","#555555","#777777","#999999","#bbbbbb","#dddddd"],
		2: ["#04476c","#4d998d","#77be99","#a7dca6","#cef19a","#0e948c","#64ad93","#8fcda0","#bbe7a0","#dcefc1"],
		3: ["#0075c2","#1aaf5d","#f2c500","#f45b00","#8e0000","#0e948c","#8cbb2c","#f3de00","#c02d00","#5b0101"]
	};
	return _db[_palette_number];
}
