gdjs._358Code = {};
gdjs._358Code.localVariables = [];
gdjs._358Code.idToCallbackMap = new Map();
gdjs._358Code.GDbackgroundObjects1= [];
gdjs._358Code.GDbackgroundObjects2= [];
gdjs._358Code.GDtalk1Objects1= [];
gdjs._358Code.GDtalk1Objects2= [];
gdjs._358Code.GDtalk2Objects1= [];
gdjs._358Code.GDtalk2Objects2= [];
gdjs._358Code.GDtalk3Objects1= [];
gdjs._358Code.GDtalk3Objects2= [];
gdjs._358Code.GDnareistionObjects1= [];
gdjs._358Code.GDnareistionObjects2= [];
gdjs._358Code.GDreturnObjects1= [];
gdjs._358Code.GDreturnObjects2= [];


gdjs._358Code.mapOfGDgdjs_9546_9595358Code_9546GDreturnObjects1Objects = Hashtable.newFrom({"return": gdjs._358Code.GDreturnObjects1});
gdjs._358Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "Bittersweet Goodbye.mp3", false, 80, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk1"), gdjs._358Code.GDtalk1Objects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "photo");
}
{for(var i = 0, len = gdjs._358Code.GDtalk1Objects1.length ;i < len;++i) {
    gdjs._358Code.GDtalk1Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk1"), gdjs._358Code.GDtalk1Objects1);
{for(var i = 0, len = gdjs._358Code.GDtalk1Objects1.length ;i < len;++i) {
    gdjs._358Code.GDtalk1Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 3;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk1"), gdjs._358Code.GDtalk1Objects1);
{for(var i = 0, len = gdjs._358Code.GDtalk1Objects1.length ;i < len;++i) {
    gdjs._358Code.GDtalk1Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("talk2"), gdjs._358Code.GDtalk2Objects1);
{for(var i = 0, len = gdjs._358Code.GDtalk2Objects1.length ;i < len;++i) {
    gdjs._358Code.GDtalk2Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 5;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk2"), gdjs._358Code.GDtalk2Objects1);
{for(var i = 0, len = gdjs._358Code.GDtalk2Objects1.length ;i < len;++i) {
    gdjs._358Code.GDtalk2Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 7;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk2"), gdjs._358Code.GDtalk2Objects1);
{for(var i = 0, len = gdjs._358Code.GDtalk2Objects1.length ;i < len;++i) {
    gdjs._358Code.GDtalk2Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("talk3"), gdjs._358Code.GDtalk3Objects1);
{for(var i = 0, len = gdjs._358Code.GDtalk3Objects1.length ;i < len;++i) {
    gdjs._358Code.GDtalk3Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 9;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk3"), gdjs._358Code.GDtalk3Objects1);
{for(var i = 0, len = gdjs._358Code.GDtalk3Objects1.length ;i < len;++i) {
    gdjs._358Code.GDtalk3Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 11;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk3"), gdjs._358Code.GDtalk3Objects1);
{for(var i = 0, len = gdjs._358Code.GDtalk3Objects1.length ;i < len;++i) {
    gdjs._358Code.GDtalk3Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("nareistion"), gdjs._358Code.GDnareistionObjects1);
{for(var i = 0, len = gdjs._358Code.GDnareistionObjects1.length ;i < len;++i) {
    gdjs._358Code.GDnareistionObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 11;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("nareistion"), gdjs._358Code.GDnareistionObjects1);
{for(var i = 0, len = gdjs._358Code.GDnareistionObjects1.length ;i < len;++i) {
    gdjs._358Code.GDnareistionObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("return"), gdjs._358Code.GDreturnObjects1);
{for(var i = 0, len = gdjs._358Code.GDreturnObjects1.length ;i < len;++i) {
    gdjs._358Code.GDreturnObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 14;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("return"), gdjs._358Code.GDreturnObjects1);
{for(var i = 0, len = gdjs._358Code.GDreturnObjects1.length ;i < len;++i) {
    gdjs._358Code.GDreturnObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("return"), gdjs._358Code.GDreturnObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._358Code.mapOfGDgdjs_9546_9595358Code_9546GDreturnObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "#5", true);
}
}

}


};

gdjs._358Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._358Code.GDbackgroundObjects1.length = 0;
gdjs._358Code.GDbackgroundObjects2.length = 0;
gdjs._358Code.GDtalk1Objects1.length = 0;
gdjs._358Code.GDtalk1Objects2.length = 0;
gdjs._358Code.GDtalk2Objects1.length = 0;
gdjs._358Code.GDtalk2Objects2.length = 0;
gdjs._358Code.GDtalk3Objects1.length = 0;
gdjs._358Code.GDtalk3Objects2.length = 0;
gdjs._358Code.GDnareistionObjects1.length = 0;
gdjs._358Code.GDnareistionObjects2.length = 0;
gdjs._358Code.GDreturnObjects1.length = 0;
gdjs._358Code.GDreturnObjects2.length = 0;

gdjs._358Code.eventsList0(runtimeScene);
gdjs._358Code.GDbackgroundObjects1.length = 0;
gdjs._358Code.GDbackgroundObjects2.length = 0;
gdjs._358Code.GDtalk1Objects1.length = 0;
gdjs._358Code.GDtalk1Objects2.length = 0;
gdjs._358Code.GDtalk2Objects1.length = 0;
gdjs._358Code.GDtalk2Objects2.length = 0;
gdjs._358Code.GDtalk3Objects1.length = 0;
gdjs._358Code.GDtalk3Objects2.length = 0;
gdjs._358Code.GDnareistionObjects1.length = 0;
gdjs._358Code.GDnareistionObjects2.length = 0;
gdjs._358Code.GDreturnObjects1.length = 0;
gdjs._358Code.GDreturnObjects2.length = 0;


return;

}

gdjs['_358Code'] = gdjs._358Code;
