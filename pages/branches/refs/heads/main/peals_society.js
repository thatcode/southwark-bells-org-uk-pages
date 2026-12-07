var mo = false;
var pp = 6; <!--- Adjust this number up for each new peal --->
bb = new Array(12);
bb[0] = 'Treble';
bb[1] = '2<sup>nd</sup>';
bb[2] = '3<sup>rd</sup>';
bb[3] = '4<sup>th</sup>';
bb[4] = '5<sup>th</sup>';
bb[5] = '6<sup>th</sup>';
bb[6] = '7<sup>th</sup>';
bb[7] = '8<sup>th</sup>';
bb[8] = '9<sup>th</sup>';
bb[9] = '10<sup>th</sup>';
bb[10] = '11<sup>th</sup>';
bb[11] = 'Tenor';
bh = new Array(pp);
pb = new Array(pp);
for (i=0;i<pp;i++)
{ pb[i] = new Array(20);
}
bh[0] = 400;
pb[0][0] = 'Southwark Cathedral Society Of Bellringers';
pb[0][1] = 'SOUTHWARK CATHEDRAL';
pb[0][2] = 'Wednesday 9<sup>th</sup> November, 1988 in 3 hours 39 min';
pb[0][3] = '5,009 Stedman Cinques';
pb[0][4] = 'Composition: R W Pipe';
pb[0][5] = 'Christopher H Rogers';
pb[0][6] = 'James GA Prior';
pb[0][7] = 'Michael J Uphill';
pb[0][8] = 'Gareth Dancer';
pb[0][9] = 'Catherine N Merlane';
pb[0][10] = 'John N Hughes D’aeth';
pb[0][11] = 'Alan Regin';
pb[0][12] = 'Dennis A Hewitt';
pb[0][13] = 'Harold W Rogers';
pb[0][14] = 'James Phillips';
pb[0][15] = 'Michael P Moreton';
pb[0][16] = 'Richard B Grimmett';
pb[0][17] = 'Conducted by John N Hughes D’aeth';
pb[0][18] = '2 – Circled tower to peals twice<br/>3 – 150th twelve bell peal.<br/>The band represented those who ring regularly at the Cathedral.<br/>Rung following the opening of the new Chapter House by Her Majesty, Queen Elizabeth II.';

bh[1] = 360;
pb[1][0] = 'Southwark Cathedral Society Of Bellringers';
pb[1][1] = 'SOUTHWARK CATHEDRAL';
pb[1][2] = 'Tuesday, 9<sup>th</sup> April, 2002 in 3 hours 43 min';
pb[1][3] = '5,007 Stedman Cinques';
pb[1][4] = 'Composition: John Pladdys';
pb[1][5] = 'Samantha J Hovey';
pb[1][6] = 'John Pladdys';
pb[1][7] = 'John W T Hibbert';
pb[1][8] = 'Mark A S Jones';
pb[1][9] = 'Lloyd S Cartwright';
pb[1][10] = 'Christopher N McCarthy';
pb[1][11] = 'Ian G Mills'; 
pb[1][12] = 'Anthony A Nunn';
pb[1][13] = 'Michael J Palmer';
pb[1][14] = 'Clive Holloway';
pb[1][15] = 'Oliver D Cross';
pb[1][16] = 'Anthony S Braben';
pb[1][17] = 'Conducted by John Pladdys';
pb[1][18] = 'Rung half muffled in memory of HRH Queen Elizabeth the Queen Mother,on the evening of her funeral.';

pb[2][0] = 'Ancient Society of College Youths and<br/>Southwark Cathedral Society Of Bellringers';
bh[2] = 330;
pb[2][1] = 'SOUTHWARK CATHEDRAL';
pb[2][2] = 'Saturday, 24<sup>th</sup> November, 2007 in 3 hours 11 min';
pb[2][3] = '5,056 Cambridge Surprise Major';
pb[2][4] = 'Comp. C Middleton arr. H Johnson';
pb[2][5] = 'Cathy L A Cheeseman';
pb[2][6] = 'Michael J Uphill';
pb[2][7] = 'Louise C Palmer';
pb[2][8] = 'Peter Valuks';
pb[2][9] = 'Gavin D Bennett';
pb[2][10] = 'Michael J Palmer';
pb[2][11] = 'Jason W Hughes';
pb[2][16] = 'Hilary FC Small';
pb[2][17] = 'Conducted by Jason W Hughes';
pb[2][18] = '1st Peal on the "Jim Prior" eight. To Celebrate the 400th anniversary of the baptism of John Harvard in this church. For the patronal festival. To mark the diamond wedding anniversary of HM the Queen and the Duke of Edinburgh.</em>';

bh[3] = 380;
pb[3][0] = 'Southwark Cathedral Society Of Bellringers';
pb[3][1] = 'EXETER CATHEDRAL';
pb[3][2] = 'Saturday, 26<sup>th</sup> April, 2008 in 3 hours 57 min';
pb[3][3] = '5,007 Stedman Cinques';
pb[3][4] = 'Composition: M J Uphill';
pb[3][5] = 'Jason W Hughes';
pb[3][6] = 'William J Dawson';
pb[3][7] = 'Louise C Palmer';
pb[3][8] = 'Rupert J Cheeseman';
pb[3][9] = 'Michael J Uphill';
pb[3][10] = 'Michael J Palmer';
pb[3][11] = 'Martin J Cansdale';
pb[3][12] = 'Leon G Thompson';
pb[3][13] = 'Christopher N McCarthy';
pb[3][14] = 'David G Maynard';
pb[3][15] = 'Hilary F C Small';
pb[3][16] = 'Peter Valuks';
pb[3][17] = 'Conducted by Michael J Uphill';
pb[3][18] = 'A farewell compliment to Southwark ringer Timothy Billings and his partner Geoffrey Dallimer. Rung with the very best wishes of this band and all at Southwark Cathedral as they leave London to commence their new venture on the Isle of Arran.';

bh[4] = 340;
pb[4][0] = 'Southwark Cathedral Society Of Bellringers';
pb[4][1] = 'WORCESTER CATHEDRAL';
pb[4][2] = 'Saturday, 24<sup>th</sup> January, 2009 in 3 hours 50 min';
pb[4][3] = '5,007 Stedman Cinques';
pb[4][4] = 'Composition: Michael J Uphill';
pb[4][5] = 'Nigel Pointer';
pb[4][6] = 'Louise C Palmer';
pb[4][7] = 'Stephen J F Mitchell';
pb[4][8] = 'David N Wallis';
pb[4][9] = 'Michael J Uphill';
pb[4][10] = 'Gavin D Bennett';
pb[4][11] = 'Jason W Hughes';
pb[4][12] = 'Leon G Thompson'; 
pb[4][13] = 'Andrew P F Bradford';
pb[4][14] = 'Michael J Palmer';
pb[4][15] = 'Christopher N McCarthy';
pb[4][16] = 'David G Maynard';
pb[4][17] = 'Conducted by Michael J Uphill';
pb[4][18] = '100th peal of Stedman as Conductor. Compliments to Peter Valuks on scoring a peal today.';

bh[5] = 360;
pb[5][0] = 'Southwark Cathedral Society Of Bellringers';
pb[5][1] = 'LIVERPOOL CATHEDRAL';
pb[5][2] = 'Friday, 1<sup>st</sup> January, 2010 in 4 hours 19 min';
pb[5][3] = '5,007 Stedman Cinques';
pb[5][4] = 'Composition: Michael J Uphill (5007 no 4 var no 9)';
pb[5][5] = 'Matthew E Rayner';
pb[5][6] = 'Ian K Bushell';
pb[5][7] = 'Clare E F Dyer';
pb[5][8] = 'Heather M Forster';
pb[5][9] = 'Michael J Uphill';
pb[5][10] = 'Jason W Hughes';
pb[5][11] = 'Ian G Mills';
pb[5][12] = 'Leon G Thompson'; 
pb[5][13] = 'David G Maynard';
pb[5][14] = 'Andrew J Graham';
pb[5][15] = 'Andrew P F Bradford';
pb[5][16] = 'Peter Valuks';
pb[5][17] = 'Conducted by Michael J Uphill';
pb[5][18] = '90th Birthday compliment to Valdemars Valuks, father of the tenor ringer.<br/>MIGHTY SOUTHWARK!!!';


function popup( p )
{
	var b;
	var l = 100;
	var t = 40;
	var tx = '<table width=100% border=0 cellspacing=0 cellpadding=0>';
	tx += '<tr><td colspan=2 class="peal1">'+pb[p][0]+'</td></tr>';
	tx += '<tr><td colspan=2 class="peal1">'+pb[p][1]+'</td></tr>';
	tx += '<tr><td colspan=2 class="peal1">'+pb[p][2]+'</td></tr>';
	tx += '<tr><td colspan=2 class="peal1"><strong>'+pb[p][3]+'</strong></td></tr>';
	tx += '<tr><td colspan=2 class="peal1"><em>'+pb[p][4]+'</em><br><br></td></tr>';
	for (b=5; b<17; b++)
	{ if (pb[p][b]!=null)
		{ tx += '<tr><td class="peal2">'+pb[p][b]+'</td><td class="peal3">'+bb[b-5]+'</td></tr>';
		}
	}
	tx += '<tr><td colspan=2 class="peal1"><em>'+pb[p][17]+'</em><br><br></td></tr>';
	tx += '<tr><td colspan=2 class="peal2">'+pb[p][18]+'</td></tr>';
	tx += '</table>';
	if (document.documentElement)
	{	t += document.documentElement.scrollTop;
		l += document.documentElement.scrollLeft;
	}
	else
	{	t += document.body.scrollTop;
		l += document.body.scrollLeft;
	}
	document.getElementById('peal').style.top = t+"px";
	document.getElementById('peal').style.left = l+"px";
	document.getElementById('peal').style.height = bh[p]+'px';
	document.getElementById('peal').innerHTML = tx;
	document.getElementById('peal').style.visibility = 'visible';
}

function xpopup()
{
	document.getElementById('peal').innerHTML = '';
	document.getElementById('peal').style.visibility = 'hidden';
}
