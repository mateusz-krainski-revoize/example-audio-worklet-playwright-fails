class MicrophoneProcessor extends AudioWorkletProcessor {
  process(inputs) {
    const [input] = inputs;
    const [channel] = input ?? [];

    if (channel) {
      this.port.postMessage({
        audioSamples: new Float32Array(channel),
        timestamp: currentTime,
      });
    }

    return true;
  }
}

registerProcessor("microphone-processor", MicrophoneProcessor);
