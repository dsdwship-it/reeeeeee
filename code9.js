gdjs._356Code = {};
gdjs._356Code.localVariables = [];
gdjs._356Code.idToCallbackMap = new Map();
gdjs._356Code.GDbackgroundObjects1= [];
gdjs._356Code.GDbackgroundObjects2= [];
gdjs._356Code.GDtalk1Objects1= [];
gdjs._356Code.GDtalk1Objects2= [];


gdjs._356Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk1"), gdjs._356Code.GDtalk1Objects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "photo");
}
{for(var i = 0, len = gdjs._356Code.GDtalk1Objects1.length ;i < len;++i) {
    gdjs._356Code.GDtalk1Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk1"), gdjs._356Code.GDtalk1Objects1);
{for(var i = 0, len = gdjs._356Code.GDtalk1Objects1.length ;i < len;++i) {
    gdjs._356Code.GDtalk1Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 3;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk1"), gdjs._356Code.GDtalk1Objects1);
{for(var i = 0, len = gdjs._356Code.GDtalk1Objects1.length ;i < len;++i) {
    gdjs._356Code.GDtalk1Objects1[i].hide();
}
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "#7", false);
}
}

}


};

gdjs._356Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._356Code.GDbackgroundObjects1.length = 0;
gdjs._356Code.GDbackgroundObjects2.length = 0;
gdjs._356Code.GDtalk1Objects1.length = 0;
gdjs._356Code.GDtalk1Objects2.length = 0;

gdjs._356Code.eventsList0(runtimeScene);
gdjs._356Code.GDbackgroundObjects1.length = 0;
gdjs._356Code.GDbackgroundObjects2.length = 0;
gdjs._356Code.GDtalk1Objects1.length = 0;
gdjs._356Code.GDtalk1Objects2.length = 0;


return;

}

gdjs['_356Code'] = gdjs._356Code;
