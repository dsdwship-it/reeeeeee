gdjs._44396_47693_49549Code = {};
gdjs._44396_47693_49549Code.localVariables = [];
gdjs._44396_47693_49549Code.idToCallbackMap = new Map();
gdjs._44396_47693_49549Code.GDgumongObjects1= [];
gdjs._44396_47693_49549Code.GDgumongObjects2= [];
gdjs._44396_47693_49549Code.GDtalk8Objects1= [];
gdjs._44396_47693_49549Code.GDtalk8Objects2= [];
gdjs._44396_47693_49549Code.GDtalk9Objects1= [];
gdjs._44396_47693_49549Code.GDtalk9Objects2= [];
gdjs._44396_47693_49549Code.GDbuttonObjects1= [];
gdjs._44396_47693_49549Code.GDbuttonObjects2= [];
gdjs._44396_47693_49549Code.GDtuuuObjects1= [];
gdjs._44396_47693_49549Code.GDtuuuObjects2= [];
gdjs._44396_47693_49549Code.GDtalk1Objects1= [];
gdjs._44396_47693_49549Code.GDtalk1Objects2= [];


gdjs._44396_47693_49549Code.mapOfGDgdjs_9546_959544396_959547693_959549549Code_9546GDtuuuObjects1Objects = Hashtable.newFrom({"tuuu": gdjs._44396_47693_49549Code.GDtuuuObjects1});
gdjs._44396_47693_49549Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk1"), gdjs._44396_47693_49549Code.GDtalk1Objects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "phototimer3");
}
{for(var i = 0, len = gdjs._44396_47693_49549Code.GDtalk1Objects1.length ;i < len;++i) {
    gdjs._44396_47693_49549Code.GDtalk1Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer3") > 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk1"), gdjs._44396_47693_49549Code.GDtalk1Objects1);
{for(var i = 0, len = gdjs._44396_47693_49549Code.GDtalk1Objects1.length ;i < len;++i) {
    gdjs._44396_47693_49549Code.GDtalk1Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer3") > 4;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk1"), gdjs._44396_47693_49549Code.GDtalk1Objects1);
{for(var i = 0, len = gdjs._44396_47693_49549Code.GDtalk1Objects1.length ;i < len;++i) {
    gdjs._44396_47693_49549Code.GDtalk1Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("talk8"), gdjs._44396_47693_49549Code.GDtalk8Objects1);
{for(var i = 0, len = gdjs._44396_47693_49549Code.GDtalk8Objects1.length ;i < len;++i) {
    gdjs._44396_47693_49549Code.GDtalk8Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer3") > 6;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk8"), gdjs._44396_47693_49549Code.GDtalk8Objects1);
{for(var i = 0, len = gdjs._44396_47693_49549Code.GDtalk8Objects1.length ;i < len;++i) {
    gdjs._44396_47693_49549Code.GDtalk8Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer3") > 9;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk8"), gdjs._44396_47693_49549Code.GDtalk8Objects1);
{for(var i = 0, len = gdjs._44396_47693_49549Code.GDtalk8Objects1.length ;i < len;++i) {
    gdjs._44396_47693_49549Code.GDtalk8Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("talk9"), gdjs._44396_47693_49549Code.GDtalk9Objects1);
{for(var i = 0, len = gdjs._44396_47693_49549Code.GDtalk9Objects1.length ;i < len;++i) {
    gdjs._44396_47693_49549Code.GDtalk9Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer3") > 11;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk9"), gdjs._44396_47693_49549Code.GDtalk9Objects1);
{for(var i = 0, len = gdjs._44396_47693_49549Code.GDtalk9Objects1.length ;i < len;++i) {
    gdjs._44396_47693_49549Code.GDtalk9Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer3") > 14;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk9"), gdjs._44396_47693_49549Code.GDtalk9Objects1);
{for(var i = 0, len = gdjs._44396_47693_49549Code.GDtalk9Objects1.length ;i < len;++i) {
    gdjs._44396_47693_49549Code.GDtalk9Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("button"), gdjs._44396_47693_49549Code.GDbuttonObjects1);
{for(var i = 0, len = gdjs._44396_47693_49549Code.GDbuttonObjects1.length ;i < len;++i) {
    gdjs._44396_47693_49549Code.GDbuttonObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer3") > 15;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("button"), gdjs._44396_47693_49549Code.GDbuttonObjects1);
{for(var i = 0, len = gdjs._44396_47693_49549Code.GDbuttonObjects1.length ;i < len;++i) {
    gdjs._44396_47693_49549Code.GDbuttonObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("tuuu"), gdjs._44396_47693_49549Code.GDtuuuObjects1);
{for(var i = 0, len = gdjs._44396_47693_49549Code.GDtuuuObjects1.length ;i < len;++i) {
    gdjs._44396_47693_49549Code.GDtuuuObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("tuuu"), gdjs._44396_47693_49549Code.GDtuuuObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer3") > 15;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._44396_47693_49549Code.mapOfGDgdjs_9546_959544396_959547693_959549549Code_9546GDtuuuObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs._44396_47693_49549Code.GDtuuuObjects1 */
{for(var i = 0, len = gdjs._44396_47693_49549Code.GDtuuuObjects1.length ;i < len;++i) {
    gdjs._44396_47693_49549Code.GDtuuuObjects1[i].hide(false);
}
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "#1", true);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs._44396_47693_49549Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._44396_47693_49549Code.GDgumongObjects1.length = 0;
gdjs._44396_47693_49549Code.GDgumongObjects2.length = 0;
gdjs._44396_47693_49549Code.GDtalk8Objects1.length = 0;
gdjs._44396_47693_49549Code.GDtalk8Objects2.length = 0;
gdjs._44396_47693_49549Code.GDtalk9Objects1.length = 0;
gdjs._44396_47693_49549Code.GDtalk9Objects2.length = 0;
gdjs._44396_47693_49549Code.GDbuttonObjects1.length = 0;
gdjs._44396_47693_49549Code.GDbuttonObjects2.length = 0;
gdjs._44396_47693_49549Code.GDtuuuObjects1.length = 0;
gdjs._44396_47693_49549Code.GDtuuuObjects2.length = 0;
gdjs._44396_47693_49549Code.GDtalk1Objects1.length = 0;
gdjs._44396_47693_49549Code.GDtalk1Objects2.length = 0;

gdjs._44396_47693_49549Code.eventsList0(runtimeScene);
gdjs._44396_47693_49549Code.GDgumongObjects1.length = 0;
gdjs._44396_47693_49549Code.GDgumongObjects2.length = 0;
gdjs._44396_47693_49549Code.GDtalk8Objects1.length = 0;
gdjs._44396_47693_49549Code.GDtalk8Objects2.length = 0;
gdjs._44396_47693_49549Code.GDtalk9Objects1.length = 0;
gdjs._44396_47693_49549Code.GDtalk9Objects2.length = 0;
gdjs._44396_47693_49549Code.GDbuttonObjects1.length = 0;
gdjs._44396_47693_49549Code.GDbuttonObjects2.length = 0;
gdjs._44396_47693_49549Code.GDtuuuObjects1.length = 0;
gdjs._44396_47693_49549Code.GDtuuuObjects2.length = 0;
gdjs._44396_47693_49549Code.GDtalk1Objects1.length = 0;
gdjs._44396_47693_49549Code.GDtalk1Objects2.length = 0;


return;

}

gdjs['_44396_47693_49549Code'] = gdjs._44396_47693_49549Code;
