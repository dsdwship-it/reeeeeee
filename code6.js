gdjs._353Code = {};
gdjs._353Code.localVariables = [];
gdjs._353Code.idToCallbackMap = new Map();
gdjs._353Code.GDblackObjects1= [];
gdjs._353Code.GDblackObjects2= [];
gdjs._353Code.GDtalkObjects1= [];
gdjs._353Code.GDtalkObjects2= [];
gdjs._353Code.GDtalk2Objects1= [];
gdjs._353Code.GDtalk2Objects2= [];
gdjs._353Code.GDtalk3Objects1= [];
gdjs._353Code.GDtalk3Objects2= [];
gdjs._353Code.GDtalk4Objects1= [];
gdjs._353Code.GDtalk4Objects2= [];
gdjs._353Code.GDtalk5Objects1= [];
gdjs._353Code.GDtalk5Objects2= [];
gdjs._353Code.GD_95951Objects1= [];
gdjs._353Code.GD_95951Objects2= [];
gdjs._353Code.GD_95952Objects1= [];
gdjs._353Code.GD_95952Objects2= [];
gdjs._353Code.GD_95953Objects1= [];
gdjs._353Code.GD_95953Objects2= [];
gdjs._353Code.GDbuttonObjects1= [];
gdjs._353Code.GDbuttonObjects2= [];
gdjs._353Code.GDwhitheObjects1= [];
gdjs._353Code.GDwhitheObjects2= [];


gdjs._353Code.mapOfGDgdjs_9546_9595353Code_9546GDwhitheObjects1Objects = Hashtable.newFrom({"whithe": gdjs._353Code.GDwhitheObjects1});
gdjs._353Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk"), gdjs._353Code.GDtalkObjects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "phototimer5");
}
{for(var i = 0, len = gdjs._353Code.GDtalkObjects1.length ;i < len;++i) {
    gdjs._353Code.GDtalkObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer5") > 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk"), gdjs._353Code.GDtalkObjects1);
{for(var i = 0, len = gdjs._353Code.GDtalkObjects1.length ;i < len;++i) {
    gdjs._353Code.GDtalkObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer5") > 3;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk"), gdjs._353Code.GDtalkObjects1);
{for(var i = 0, len = gdjs._353Code.GDtalkObjects1.length ;i < len;++i) {
    gdjs._353Code.GDtalkObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("talk2"), gdjs._353Code.GDtalk2Objects1);
{for(var i = 0, len = gdjs._353Code.GDtalk2Objects1.length ;i < len;++i) {
    gdjs._353Code.GDtalk2Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer5") > 5;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk2"), gdjs._353Code.GDtalk2Objects1);
{for(var i = 0, len = gdjs._353Code.GDtalk2Objects1.length ;i < len;++i) {
    gdjs._353Code.GDtalk2Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer5") > 8;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk2"), gdjs._353Code.GDtalk2Objects1);
{for(var i = 0, len = gdjs._353Code.GDtalk2Objects1.length ;i < len;++i) {
    gdjs._353Code.GDtalk2Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("talk3"), gdjs._353Code.GDtalk3Objects1);
{for(var i = 0, len = gdjs._353Code.GDtalk3Objects1.length ;i < len;++i) {
    gdjs._353Code.GDtalk3Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer5") > 10;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk3"), gdjs._353Code.GDtalk3Objects1);
{for(var i = 0, len = gdjs._353Code.GDtalk3Objects1.length ;i < len;++i) {
    gdjs._353Code.GDtalk3Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer5") > 13;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk3"), gdjs._353Code.GDtalk3Objects1);
{for(var i = 0, len = gdjs._353Code.GDtalk3Objects1.length ;i < len;++i) {
    gdjs._353Code.GDtalk3Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("_1"), gdjs._353Code.GD_95951Objects1);
gdjs.copyArray(runtimeScene.getObjects("_2"), gdjs._353Code.GD_95952Objects1);
gdjs.copyArray(runtimeScene.getObjects("_3"), gdjs._353Code.GD_95953Objects1);
gdjs.copyArray(runtimeScene.getObjects("talk4"), gdjs._353Code.GDtalk4Objects1);
{for(var i = 0, len = gdjs._353Code.GDtalk4Objects1.length ;i < len;++i) {
    gdjs._353Code.GDtalk4Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._353Code.GD_95951Objects1.length ;i < len;++i) {
    gdjs._353Code.GD_95951Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._353Code.GD_95952Objects1.length ;i < len;++i) {
    gdjs._353Code.GD_95952Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._353Code.GD_95953Objects1.length ;i < len;++i) {
    gdjs._353Code.GD_95953Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer5") > 13;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("_1"), gdjs._353Code.GD_95951Objects1);
gdjs.copyArray(runtimeScene.getObjects("_2"), gdjs._353Code.GD_95952Objects1);
gdjs.copyArray(runtimeScene.getObjects("_3"), gdjs._353Code.GD_95953Objects1);
gdjs.copyArray(runtimeScene.getObjects("talk4"), gdjs._353Code.GDtalk4Objects1);
{for(var i = 0, len = gdjs._353Code.GDtalk4Objects1.length ;i < len;++i) {
    gdjs._353Code.GDtalk4Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._353Code.GD_95951Objects1.length ;i < len;++i) {
    gdjs._353Code.GD_95951Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._353Code.GD_95952Objects1.length ;i < len;++i) {
    gdjs._353Code.GD_95952Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._353Code.GD_95953Objects1.length ;i < len;++i) {
    gdjs._353Code.GD_95953Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer5") > 15;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk4"), gdjs._353Code.GDtalk4Objects1);
{for(var i = 0, len = gdjs._353Code.GDtalk4Objects1.length ;i < len;++i) {
    gdjs._353Code.GDtalk4Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("talk5"), gdjs._353Code.GDtalk5Objects1);
{for(var i = 0, len = gdjs._353Code.GDtalk5Objects1.length ;i < len;++i) {
    gdjs._353Code.GDtalk5Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer5") > 15;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk5"), gdjs._353Code.GDtalk5Objects1);
{for(var i = 0, len = gdjs._353Code.GDtalk5Objects1.length ;i < len;++i) {
    gdjs._353Code.GDtalk5Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("button"), gdjs._353Code.GDbuttonObjects1);
{for(var i = 0, len = gdjs._353Code.GDbuttonObjects1.length ;i < len;++i) {
    gdjs._353Code.GDbuttonObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer5") > 16;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("button"), gdjs._353Code.GDbuttonObjects1);
{for(var i = 0, len = gdjs._353Code.GDbuttonObjects1.length ;i < len;++i) {
    gdjs._353Code.GDbuttonObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("whithe"), gdjs._353Code.GDwhitheObjects1);
{for(var i = 0, len = gdjs._353Code.GDwhitheObjects1.length ;i < len;++i) {
    gdjs._353Code.GDwhitheObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("whithe"), gdjs._353Code.GDwhitheObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer5") > 16;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._353Code.mapOfGDgdjs_9546_9595353Code_9546GDwhitheObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("button"), gdjs._353Code.GDbuttonObjects1);
{for(var i = 0, len = gdjs._353Code.GDbuttonObjects1.length ;i < len;++i) {
    gdjs._353Code.GDbuttonObjects1[i].hide(false);
}
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "#4", true);
}
}

}


};

gdjs._353Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._353Code.GDblackObjects1.length = 0;
gdjs._353Code.GDblackObjects2.length = 0;
gdjs._353Code.GDtalkObjects1.length = 0;
gdjs._353Code.GDtalkObjects2.length = 0;
gdjs._353Code.GDtalk2Objects1.length = 0;
gdjs._353Code.GDtalk2Objects2.length = 0;
gdjs._353Code.GDtalk3Objects1.length = 0;
gdjs._353Code.GDtalk3Objects2.length = 0;
gdjs._353Code.GDtalk4Objects1.length = 0;
gdjs._353Code.GDtalk4Objects2.length = 0;
gdjs._353Code.GDtalk5Objects1.length = 0;
gdjs._353Code.GDtalk5Objects2.length = 0;
gdjs._353Code.GD_95951Objects1.length = 0;
gdjs._353Code.GD_95951Objects2.length = 0;
gdjs._353Code.GD_95952Objects1.length = 0;
gdjs._353Code.GD_95952Objects2.length = 0;
gdjs._353Code.GD_95953Objects1.length = 0;
gdjs._353Code.GD_95953Objects2.length = 0;
gdjs._353Code.GDbuttonObjects1.length = 0;
gdjs._353Code.GDbuttonObjects2.length = 0;
gdjs._353Code.GDwhitheObjects1.length = 0;
gdjs._353Code.GDwhitheObjects2.length = 0;

gdjs._353Code.eventsList0(runtimeScene);
gdjs._353Code.GDblackObjects1.length = 0;
gdjs._353Code.GDblackObjects2.length = 0;
gdjs._353Code.GDtalkObjects1.length = 0;
gdjs._353Code.GDtalkObjects2.length = 0;
gdjs._353Code.GDtalk2Objects1.length = 0;
gdjs._353Code.GDtalk2Objects2.length = 0;
gdjs._353Code.GDtalk3Objects1.length = 0;
gdjs._353Code.GDtalk3Objects2.length = 0;
gdjs._353Code.GDtalk4Objects1.length = 0;
gdjs._353Code.GDtalk4Objects2.length = 0;
gdjs._353Code.GDtalk5Objects1.length = 0;
gdjs._353Code.GDtalk5Objects2.length = 0;
gdjs._353Code.GD_95951Objects1.length = 0;
gdjs._353Code.GD_95951Objects2.length = 0;
gdjs._353Code.GD_95952Objects1.length = 0;
gdjs._353Code.GD_95952Objects2.length = 0;
gdjs._353Code.GD_95953Objects1.length = 0;
gdjs._353Code.GD_95953Objects2.length = 0;
gdjs._353Code.GDbuttonObjects1.length = 0;
gdjs._353Code.GDbuttonObjects2.length = 0;
gdjs._353Code.GDwhitheObjects1.length = 0;
gdjs._353Code.GDwhitheObjects2.length = 0;


return;

}

gdjs['_353Code'] = gdjs._353Code;
