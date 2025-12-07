gdjs._357Code = {};
gdjs._357Code.localVariables = [];
gdjs._357Code.idToCallbackMap = new Map();
gdjs._357Code.GDbackgroundObjects1= [];
gdjs._357Code.GDbackgroundObjects2= [];
gdjs._357Code.GDtalkObjects1= [];
gdjs._357Code.GDtalkObjects2= [];
gdjs._357Code.GDtalk2Objects1= [];
gdjs._357Code.GDtalk2Objects2= [];
gdjs._357Code.GDtalk3Objects1= [];
gdjs._357Code.GDtalk3Objects2= [];
gdjs._357Code.GDtalk5Objects1= [];
gdjs._357Code.GDtalk5Objects2= [];
gdjs._357Code.GDtalk4Objects1= [];
gdjs._357Code.GDtalk4Objects2= [];
gdjs._357Code.GDretrunsuntagObjects1= [];
gdjs._357Code.GDretrunsuntagObjects2= [];
gdjs._357Code.GDnareisatonObjects1= [];
gdjs._357Code.GDnareisatonObjects2= [];


gdjs._357Code.mapOfGDgdjs_9546_9595357Code_9546GDretrunsuntagObjects1Objects = Hashtable.newFrom({"retrunsuntag": gdjs._357Code.GDretrunsuntagObjects1});
gdjs._357Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "Final Goodbye.mp3", false, 70, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk"), gdjs._357Code.GDtalkObjects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "photo");
}
{for(var i = 0, len = gdjs._357Code.GDtalkObjects1.length ;i < len;++i) {
    gdjs._357Code.GDtalkObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk"), gdjs._357Code.GDtalkObjects1);
{for(var i = 0, len = gdjs._357Code.GDtalkObjects1.length ;i < len;++i) {
    gdjs._357Code.GDtalkObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 3;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk"), gdjs._357Code.GDtalkObjects1);
{for(var i = 0, len = gdjs._357Code.GDtalkObjects1.length ;i < len;++i) {
    gdjs._357Code.GDtalkObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("talk2"), gdjs._357Code.GDtalk2Objects1);
{for(var i = 0, len = gdjs._357Code.GDtalk2Objects1.length ;i < len;++i) {
    gdjs._357Code.GDtalk2Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 5;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk2"), gdjs._357Code.GDtalk2Objects1);
{for(var i = 0, len = gdjs._357Code.GDtalk2Objects1.length ;i < len;++i) {
    gdjs._357Code.GDtalk2Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 7;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk2"), gdjs._357Code.GDtalk2Objects1);
{for(var i = 0, len = gdjs._357Code.GDtalk2Objects1.length ;i < len;++i) {
    gdjs._357Code.GDtalk2Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("talk3"), gdjs._357Code.GDtalk3Objects1);
{for(var i = 0, len = gdjs._357Code.GDtalk3Objects1.length ;i < len;++i) {
    gdjs._357Code.GDtalk3Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 10;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk3"), gdjs._357Code.GDtalk3Objects1);
{for(var i = 0, len = gdjs._357Code.GDtalk3Objects1.length ;i < len;++i) {
    gdjs._357Code.GDtalk3Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 12;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk3"), gdjs._357Code.GDtalk3Objects1);
{for(var i = 0, len = gdjs._357Code.GDtalk3Objects1.length ;i < len;++i) {
    gdjs._357Code.GDtalk3Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("talk5"), gdjs._357Code.GDtalk5Objects1);
{for(var i = 0, len = gdjs._357Code.GDtalk5Objects1.length ;i < len;++i) {
    gdjs._357Code.GDtalk5Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 14;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk5"), gdjs._357Code.GDtalk5Objects1);
{for(var i = 0, len = gdjs._357Code.GDtalk5Objects1.length ;i < len;++i) {
    gdjs._357Code.GDtalk5Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 16;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk5"), gdjs._357Code.GDtalk5Objects1);
{for(var i = 0, len = gdjs._357Code.GDtalk5Objects1.length ;i < len;++i) {
    gdjs._357Code.GDtalk5Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("talk4"), gdjs._357Code.GDtalk4Objects1);
{for(var i = 0, len = gdjs._357Code.GDtalk4Objects1.length ;i < len;++i) {
    gdjs._357Code.GDtalk4Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 18;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk4"), gdjs._357Code.GDtalk4Objects1);
{for(var i = 0, len = gdjs._357Code.GDtalk4Objects1.length ;i < len;++i) {
    gdjs._357Code.GDtalk4Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 20;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk4"), gdjs._357Code.GDtalk4Objects1);
{for(var i = 0, len = gdjs._357Code.GDtalk4Objects1.length ;i < len;++i) {
    gdjs._357Code.GDtalk4Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("retrunsuntag"), gdjs._357Code.GDretrunsuntagObjects1);
{for(var i = 0, len = gdjs._357Code.GDretrunsuntagObjects1.length ;i < len;++i) {
    gdjs._357Code.GDretrunsuntagObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 25;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("retrunsuntag"), gdjs._357Code.GDretrunsuntagObjects1);
{for(var i = 0, len = gdjs._357Code.GDretrunsuntagObjects1.length ;i < len;++i) {
    gdjs._357Code.GDretrunsuntagObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("retrunsuntag"), gdjs._357Code.GDretrunsuntagObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._357Code.mapOfGDgdjs_9546_9595357Code_9546GDretrunsuntagObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "#5", true);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("nareisaton"), gdjs._357Code.GDnareisatonObjects1);
{for(var i = 0, len = gdjs._357Code.GDnareisatonObjects1.length ;i < len;++i) {
    gdjs._357Code.GDnareisatonObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 22;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("nareisaton"), gdjs._357Code.GDnareisatonObjects1);
{for(var i = 0, len = gdjs._357Code.GDnareisatonObjects1.length ;i < len;++i) {
    gdjs._357Code.GDnareisatonObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs._357Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._357Code.GDbackgroundObjects1.length = 0;
gdjs._357Code.GDbackgroundObjects2.length = 0;
gdjs._357Code.GDtalkObjects1.length = 0;
gdjs._357Code.GDtalkObjects2.length = 0;
gdjs._357Code.GDtalk2Objects1.length = 0;
gdjs._357Code.GDtalk2Objects2.length = 0;
gdjs._357Code.GDtalk3Objects1.length = 0;
gdjs._357Code.GDtalk3Objects2.length = 0;
gdjs._357Code.GDtalk5Objects1.length = 0;
gdjs._357Code.GDtalk5Objects2.length = 0;
gdjs._357Code.GDtalk4Objects1.length = 0;
gdjs._357Code.GDtalk4Objects2.length = 0;
gdjs._357Code.GDretrunsuntagObjects1.length = 0;
gdjs._357Code.GDretrunsuntagObjects2.length = 0;
gdjs._357Code.GDnareisatonObjects1.length = 0;
gdjs._357Code.GDnareisatonObjects2.length = 0;

gdjs._357Code.eventsList0(runtimeScene);
gdjs._357Code.GDbackgroundObjects1.length = 0;
gdjs._357Code.GDbackgroundObjects2.length = 0;
gdjs._357Code.GDtalkObjects1.length = 0;
gdjs._357Code.GDtalkObjects2.length = 0;
gdjs._357Code.GDtalk2Objects1.length = 0;
gdjs._357Code.GDtalk2Objects2.length = 0;
gdjs._357Code.GDtalk3Objects1.length = 0;
gdjs._357Code.GDtalk3Objects2.length = 0;
gdjs._357Code.GDtalk5Objects1.length = 0;
gdjs._357Code.GDtalk5Objects2.length = 0;
gdjs._357Code.GDtalk4Objects1.length = 0;
gdjs._357Code.GDtalk4Objects2.length = 0;
gdjs._357Code.GDretrunsuntagObjects1.length = 0;
gdjs._357Code.GDretrunsuntagObjects2.length = 0;
gdjs._357Code.GDnareisatonObjects1.length = 0;
gdjs._357Code.GDnareisatonObjects2.length = 0;


return;

}

gdjs['_357Code'] = gdjs._357Code;
