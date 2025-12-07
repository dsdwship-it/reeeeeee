gdjs._351Code = {};
gdjs._351Code.localVariables = [];
gdjs._351Code.idToCallbackMap = new Map();
gdjs._351Code.GDblackObjects1= [];
gdjs._351Code.GDblackObjects2= [];
gdjs._351Code.GDtalk10Objects1= [];
gdjs._351Code.GDtalk10Objects2= [];
gdjs._351Code.GDmungiObjects1= [];
gdjs._351Code.GDmungiObjects2= [];
gdjs._351Code.GDtalk11Objects1= [];
gdjs._351Code.GDtalk11Objects2= [];
gdjs._351Code.GDtalk12Objects1= [];
gdjs._351Code.GDtalk12Objects2= [];
gdjs._351Code.GDtalk13Objects1= [];
gdjs._351Code.GDtalk13Objects2= [];
gdjs._351Code.GDtalk14Objects1= [];
gdjs._351Code.GDtalk14Objects2= [];
gdjs._351Code.GDbuttomObjects1= [];
gdjs._351Code.GDbuttomObjects2= [];
gdjs._351Code.GDtoooObjects1= [];
gdjs._351Code.GDtoooObjects2= [];


gdjs._351Code.mapOfGDgdjs_9546_9595351Code_9546GDtoooObjects1Objects = Hashtable.newFrom({"tooo": gdjs._351Code.GDtoooObjects1});
gdjs._351Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk10"), gdjs._351Code.GDtalk10Objects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "phototimer4");
}
{for(var i = 0, len = gdjs._351Code.GDtalk10Objects1.length ;i < len;++i) {
    gdjs._351Code.GDtalk10Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer4") > 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk10"), gdjs._351Code.GDtalk10Objects1);
{for(var i = 0, len = gdjs._351Code.GDtalk10Objects1.length ;i < len;++i) {
    gdjs._351Code.GDtalk10Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer4") > 4;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk10"), gdjs._351Code.GDtalk10Objects1);
{for(var i = 0, len = gdjs._351Code.GDtalk10Objects1.length ;i < len;++i) {
    gdjs._351Code.GDtalk10Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("mungi"), gdjs._351Code.GDmungiObjects1);
{for(var i = 0, len = gdjs._351Code.GDmungiObjects1.length ;i < len;++i) {
    gdjs._351Code.GDmungiObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer4") > 4;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("mungi"), gdjs._351Code.GDmungiObjects1);
{for(var i = 0, len = gdjs._351Code.GDmungiObjects1.length ;i < len;++i) {
    gdjs._351Code.GDmungiObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("talk12"), gdjs._351Code.GDtalk12Objects1);
{for(var i = 0, len = gdjs._351Code.GDtalk12Objects1.length ;i < len;++i) {
    gdjs._351Code.GDtalk12Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer4") > 4;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk12"), gdjs._351Code.GDtalk12Objects1);
{for(var i = 0, len = gdjs._351Code.GDtalk12Objects1.length ;i < len;++i) {
    gdjs._351Code.GDtalk12Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer4") > 6;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk12"), gdjs._351Code.GDtalk12Objects1);
{for(var i = 0, len = gdjs._351Code.GDtalk12Objects1.length ;i < len;++i) {
    gdjs._351Code.GDtalk12Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("talk11"), gdjs._351Code.GDtalk11Objects1);
{for(var i = 0, len = gdjs._351Code.GDtalk11Objects1.length ;i < len;++i) {
    gdjs._351Code.GDtalk11Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer4") > 6;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk11"), gdjs._351Code.GDtalk11Objects1);
{for(var i = 0, len = gdjs._351Code.GDtalk11Objects1.length ;i < len;++i) {
    gdjs._351Code.GDtalk11Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer4") > 8;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk11"), gdjs._351Code.GDtalk11Objects1);
{for(var i = 0, len = gdjs._351Code.GDtalk11Objects1.length ;i < len;++i) {
    gdjs._351Code.GDtalk11Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("talk13"), gdjs._351Code.GDtalk13Objects1);
{for(var i = 0, len = gdjs._351Code.GDtalk13Objects1.length ;i < len;++i) {
    gdjs._351Code.GDtalk13Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer4") > 10;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk13"), gdjs._351Code.GDtalk13Objects1);
{for(var i = 0, len = gdjs._351Code.GDtalk13Objects1.length ;i < len;++i) {
    gdjs._351Code.GDtalk13Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer4") > 13;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk13"), gdjs._351Code.GDtalk13Objects1);
{for(var i = 0, len = gdjs._351Code.GDtalk13Objects1.length ;i < len;++i) {
    gdjs._351Code.GDtalk13Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("talk14"), gdjs._351Code.GDtalk14Objects1);
{for(var i = 0, len = gdjs._351Code.GDtalk14Objects1.length ;i < len;++i) {
    gdjs._351Code.GDtalk14Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer4") > 15;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk14"), gdjs._351Code.GDtalk14Objects1);
{for(var i = 0, len = gdjs._351Code.GDtalk14Objects1.length ;i < len;++i) {
    gdjs._351Code.GDtalk14Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer4") > 18;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk14"), gdjs._351Code.GDtalk14Objects1);
{for(var i = 0, len = gdjs._351Code.GDtalk14Objects1.length ;i < len;++i) {
    gdjs._351Code.GDtalk14Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("buttom"), gdjs._351Code.GDbuttomObjects1);
{for(var i = 0, len = gdjs._351Code.GDbuttomObjects1.length ;i < len;++i) {
    gdjs._351Code.GDbuttomObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer4") > 19;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("buttom"), gdjs._351Code.GDbuttomObjects1);
{for(var i = 0, len = gdjs._351Code.GDbuttomObjects1.length ;i < len;++i) {
    gdjs._351Code.GDbuttomObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("tooo"), gdjs._351Code.GDtoooObjects1);
{for(var i = 0, len = gdjs._351Code.GDtoooObjects1.length ;i < len;++i) {
    gdjs._351Code.GDtoooObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("tooo"), gdjs._351Code.GDtoooObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer4") > 19;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._351Code.mapOfGDgdjs_9546_9595351Code_9546GDtoooObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs._351Code.GDtoooObjects1 */
{for(var i = 0, len = gdjs._351Code.GDtoooObjects1.length ;i < len;++i) {
    gdjs._351Code.GDtoooObjects1[i].hide(false);
}
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "#2", true);
}
}

}


};

gdjs._351Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._351Code.GDblackObjects1.length = 0;
gdjs._351Code.GDblackObjects2.length = 0;
gdjs._351Code.GDtalk10Objects1.length = 0;
gdjs._351Code.GDtalk10Objects2.length = 0;
gdjs._351Code.GDmungiObjects1.length = 0;
gdjs._351Code.GDmungiObjects2.length = 0;
gdjs._351Code.GDtalk11Objects1.length = 0;
gdjs._351Code.GDtalk11Objects2.length = 0;
gdjs._351Code.GDtalk12Objects1.length = 0;
gdjs._351Code.GDtalk12Objects2.length = 0;
gdjs._351Code.GDtalk13Objects1.length = 0;
gdjs._351Code.GDtalk13Objects2.length = 0;
gdjs._351Code.GDtalk14Objects1.length = 0;
gdjs._351Code.GDtalk14Objects2.length = 0;
gdjs._351Code.GDbuttomObjects1.length = 0;
gdjs._351Code.GDbuttomObjects2.length = 0;
gdjs._351Code.GDtoooObjects1.length = 0;
gdjs._351Code.GDtoooObjects2.length = 0;

gdjs._351Code.eventsList0(runtimeScene);
gdjs._351Code.GDblackObjects1.length = 0;
gdjs._351Code.GDblackObjects2.length = 0;
gdjs._351Code.GDtalk10Objects1.length = 0;
gdjs._351Code.GDtalk10Objects2.length = 0;
gdjs._351Code.GDmungiObjects1.length = 0;
gdjs._351Code.GDmungiObjects2.length = 0;
gdjs._351Code.GDtalk11Objects1.length = 0;
gdjs._351Code.GDtalk11Objects2.length = 0;
gdjs._351Code.GDtalk12Objects1.length = 0;
gdjs._351Code.GDtalk12Objects2.length = 0;
gdjs._351Code.GDtalk13Objects1.length = 0;
gdjs._351Code.GDtalk13Objects2.length = 0;
gdjs._351Code.GDtalk14Objects1.length = 0;
gdjs._351Code.GDtalk14Objects2.length = 0;
gdjs._351Code.GDbuttomObjects1.length = 0;
gdjs._351Code.GDbuttomObjects2.length = 0;
gdjs._351Code.GDtoooObjects1.length = 0;
gdjs._351Code.GDtoooObjects2.length = 0;


return;

}

gdjs['_351Code'] = gdjs._351Code;
